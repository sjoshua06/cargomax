
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const INPUT_DIR = path.resolve("public/images");

const TIERS = {
  hero: { width: 1920, quality: 82 },
  section: { width: 1000, quality: 80 },
  logo: { width: 400, quality: 85 },
};

const HERO_FOLDERS = [
  "sp", "broker", "globe",
  "answers", "tracking", "hero", "banner",
];

const LOGO_FOLDERS = [
  "logo", "logos", "companies", "partners",
];

function getTier(filePath) {
  const relative = path.relative(INPUT_DIR, filePath);
  const parts = relative.split(path.sep);

  const folders = parts.slice(0, -1).map(
    x => x.toLowerCase()
  );

  const filename = path.basename(filePath).toLowerCase();

  if (
    folders.some(f => LOGO_FOLDERS.includes(f)) ||
    filename.includes("logo") ||
    filename.includes("untitled design")
  ) {
    return "logo";
  }

  if (
    folders.some(f => HERO_FOLDERS.includes(f)) ||
    filename.includes("hero") ||
    filename.includes("banner")
  ) {
    return "hero";
  }

  return "section";
}

// Clean filenames: lowercase, hyphens, no spaces
function cleanFilename(filename) {
  return filename
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "")
    .replace(/-+/g, "-");
}

async function getImages(directory) {
  const entries = await fs.promises.readdir(directory, {
    withFileTypes: true,
  });

  let images = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      images.push(...await getImages(fullPath));
    } else if (/\.(png|jpe?g)$/i.test(entry.name)) {
      images.push(fullPath);
    }
  }

  return images;
}

async function optimize() {
  const images = await getImages(INPUT_DIR);

  let originalTotal = 0;
  let optimizedTotal = 0;

  for (const imagePath of images) {
    try {
      const tierName = getTier(imagePath);
      const tier = TIERS[tierName];

      const metadata = await sharp(imagePath).metadata();

      // Preserve the original aspect ratio.
      // Never use crop, cover, or fixed height.
      const width = Math.min(metadata.width, tier.width);

      const relativeDir = path.dirname(imagePath);

      const originalName = path.basename(imagePath);
      const cleanName = cleanFilename(originalName);

      const outputPath = path.join(
        relativeDir,
        `${cleanName}.webp`
      );

      // Prevent accidental overwrites
      if (
        fs.existsSync(outputPath) &&
        outputPath !== imagePath
      ) {
        console.log(`SKIPPED existing: ${outputPath}`);
        continue;
      }

      const before = fs.statSync(imagePath).size;

      await sharp(imagePath)
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
          fit: "inside",
        })
        .webp({
          quality: tier.quality,
          effort: 6,
        })
        .toFile(outputPath);

      const after = fs.statSync(outputPath).size;

      originalTotal += before;
      optimizedTotal += after;

      console.log(
        `[${tierName}] ${originalName} -> ${path.basename(outputPath)}`
      );

      console.log(
        `  ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`
      );

      if (imagePath.toLowerCase().includes("gloabe")) {
        const outputMetadata = await sharp(outputPath).metadata();

        console.log(
          `  Globe dimensions: ${metadata.width}x${metadata.height} -> ${outputMetadata.width}x${outputMetadata.height}`
        );
      }

    } catch (error) {
      console.error(`FAILED: ${imagePath}`, error.message);
    }
  }

  console.log("\n========== SUMMARY ==========");
  console.log(
    `Original: ${(originalTotal / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `Optimized: ${(optimizedTotal / 1024 / 1024).toFixed(2)} MB`
  );
}

optimize();
