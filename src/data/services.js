/**
 * Content and media config for the Services overview and individual service detail pages.
 */

export const servicesHeroContent = {
  badge: "PAGE / 02 Services",
  title: "Cargo that travels seamlessly according to your timeline.",
  summary:
    "Comprehensive freight solutions tailored to your growth. Whether by air, sea, or land, we efficiently transport goods to over 50 countries, ensuring timely and accurate delivery.",
  image: {
    src: "/images/sp/pic.png",
    alt: "Aerial view of a multimodal container port, cargo airport runway, and freight highway network at sunset",
    width: 2048,
    height: 1144,
  },
};

export const customsBrokerageData = {
  hero: {
    badge: "SERVICES / 04 — CUSTOMS BROKERAGE",
    title: "Customs Brokerage",
    summary:
      "In-house licensed brokerage on every corridor we run, with entries filed and duty settled before the cargo arrives.",
    image: {
      src: "/images/broker/b.png",
      alt: "Trusted customs brokerage partnership set against an international shipping container terminal",
      width: 1920,
      height: 1080,
    },
  },
  stats: [
    { value: "1/2", unit: "days door-to-door", label: "Transit" },
    { value: "9:00 AM", unit: "", label: "Cut-off" },
    { value: "120", suffix: "+", unit: "countries", label: "Coverage" },
  ],
  features: {
    badge: "SEC / 01 Key features",
    title: "Key Features of Our Customs Brokerage Service",
    label: "What's included",
    items: [
      {
        number: "01",
        title: "24/7 Support",
        description:
          "Our in-house team provides round-the-clock assistance to ensure your shipments clear customs without any interruptions.",
      },
      {
        number: "02",
        title: "Regulatory Compliance",
        description:
          "We stay up-to-date with the latest trade regulations, tariff codes, and compliance standards to avoid delays and additional costs.",
      },
      {
        number: "03",
        title: "Accurate Documentation",
        description:
          "CargoMax handles all required paperwork, including import/export declarations, certificates of origin, and other customs documentation.",
      },
      {
        number: "04",
        title: "Duty and Tax Calculation",
        description:
          "We offer precise calculations of duties, tariffs, and taxes, providing you with a clear understanding of the costs involved.",
      },
      {
        number: "05",
        title: "Global Expertise",
        description:
          "Our experienced brokers navigate the complexities of customs regulations worldwide, ensuring your cargo moves smoothly through every checkpoint.",
      },
    ],
  },
  midImage: {
    src: "/images/services/customs.jpg",
    alt: "Customs broker reviewing shipment manifest at a container port",
    width: 1200,
    height: 800,
  },
  whyChoose: {
    badge: "SEC / 02 Why CargoMax",
    title: "Why Choose CargoMax for Your Customs Brokerage Needs?",
    items: [
      {
        tag: "A—01",
        title: "Trusted Expertise",
        description:
          "With years of experience in customs clearance, CargoMax has built a reputation for delivering reliable and hassle-free services.",
      },
      {
        tag: "A—02",
        title: "End-to-End Support",
        description:
          "From the initial assessment to the final delivery, we handle every step of the customs process, ensuring seamless logistics.",
      },
      {
        tag: "A—03",
        title: "Cost-Effective Solutions",
        description:
          "We optimize your customs processes to reduce delays and minimize costs, helping you save time and money on every shipment.",
      },
      {
        tag: "A—04",
        title: "Personalized Service",
        description:
          "Our team works closely with you to understand your specific needs, providing tailored solutions that enhance your supply chain efficiency.",
      },
    ],
  },
  benefits: {
    badge: "SEC / 03 Business benefits",
    title: "How Our Customs Brokerage Service Benefits Your Business",
    items: [
      {
        tag: "B—01",
        title: "Faster Clearance",
        description:
          "Speed up your shipping operations with quick and efficient customs clearance procedures.",
      },
      {
        tag: "B—02",
        title: "Minimized Risk",
        description:
          "Reduce the risk of penalties, delays, and non-compliance with our accurate and up-to-date knowledge of international trade laws.",
      },
      {
        tag: "B—03",
        title: "Optimized Supply Chain",
        description:
          "Improve the efficiency of your logistics and keep your supply chain moving with our reliable customs brokerage services.",
      },
    ],
  },
  howItWorks: {
    badge: "SEC / 04 How this service works",
    title: "Four filings, no queue.",
    summary:
      "The same sequence on every entry, so nothing depends on which broker happens to be on shift.",
    steps: [
      {
        tag: "Step 01",
        title: "Review documents",
        description:
          "Commercial invoice, packing list and origin evidence are checked for gaps before anything is submitted.",
      },
      {
        tag: "Step 02",
        title: "Classify & value",
        description:
          "HS classification and customs value are set and recorded, with any ruling or preference evidence attached to the file.",
      },
      {
        tag: "Step 03",
        title: "File & follow",
        description:
          "The entry is filed ahead of arrival and tracked through to release, with holds and exams answered by us, not by you.",
      },
      {
        tag: "Step 04",
        title: "Release & retain",
        description:
          "Cargo releases on arrival, duties are settled on your account, and the full entry pack is retained for audit.",
      },
    ],
  },
  closingCta: {
    title: "Get Started with CargoMax’s Customs Brokerage Services",
    summary:
      "Ensure a smooth and compliant shipping experience with CargoMax’s expert customs brokerage solutions. Contact our team today to learn how we can help you navigate the complexities of global trade with ease.",
    ctaLabel: "Contact Our Team",
    ctaTo: "/contact",
  },
  sidebar: {
    highlightTag: "Licensed brokerage desk",
    highlightTitle: "Pre-arrival clearance across 120+ countries",
    serviceName: "Customs Brokerage",
  },
};
