/**
 * Content and media config for the Home landing page.
 */

export const heroContent = {
  title: "Freight that moves on your schedule.",
  summary:
    "End-to-end freight solutions that scale with your ambitions. Air, ocean, and road — we move cargo across 50+ countries with precision and speed.",
  cta: {
    label: "Book Shipment",
    to: "/contact",
  },
  videoSrc: "/images/landing/landing.mp4",
  scrollLabel: "Scroll to stay on route",
};

// Global Network & Accreditations showcase data (order defines slideshow sequence).
export const trustedCompanies = {
  eyebrow: "Our Global Network & Accreditations",
  title: "Connected globally. Trusted professionally.",
  logos: [
    {
      id: "jctrans",
      title: "JCTRANS",
      classification: "Global Logistics Network Member",
      description:
        "We’re a trusted logistics provider with a global reach, proudly registered on JC Trans. Connect with us for reliable and efficient freight forwarding solutions.",
      src: "/images/companies/jctrans.webp",
      width: 444,
      height: 250,
    },
    {
      id: "wcaworld",
      title: "WCAworld",
      classification: "Independent Freight Forwarders Network",
      description:
        "WCAworld is the world’s largest and most powerful network of independent freight forwarders, with over 13,356 member offices in 197 countries worldwide.",
      src: "/images/companies/logo_wcaworld.webp",
      width: 350,
      height: 130,
    },
    {
      id: "msme",
      title: "MSME",
      classification: "Government of India Certified Enterprise",
      description:
        "We’re proud to be an MSME-certified enterprise, dedicated to innovation and growth. Partner with us to experience the dynamism of Indian micro, small, and medium businesses.",
      src: "/images/companies/msme.webp",
      width: 1280,
      height: 540,
    },
    {
      id: "mto",
      title: "MTO",
      classification: "Licensed Multimodal Transport Operator",
      description:
        "We’re a licensed and MTO-registered transportation company, committed to safe and compliant operations. Count on us for your cargo needs.",
      src: "/images/companies/mto.webp",
      width: 300,
      height: 300,
      trimBorder: true,
    },
    {
      id: "neptune",
      title: "Neptune Consol",
      classification: "Global NVOCC & LCL Consolidation Network",
      description:
        "Proudly a registered member of the NEPTUNE Network – Connecting globally for seamless NVOCC & LCL cargo solutions.",
      src: "/images/companies/neptune.webp",
      width: 531,
      height: 116,
    },
  ],
};

export const globalNetworkContent = {
  badge: "SEC / 02 Global network",
  summary:
    "Guaranteed space on the Chennai—Europe corridor, extended worldwide through vetted partner lanes — monitored and rerouted in real time from our network desk.",
  cta: {
    label: "Book Shipment",
    to: "/contact",
  },
  inlineImages: {
    corridor: {
      src: "/images/services/cif.webp",
      alt: "Container vessel at sea",
    },
    lane: {
      src: "/images/services/warehouse.webp",
      alt: "CargoMax warehousing operations",
    },
  },
  mapImage: {
    src: "/images/globe/final.webp",
    alt: "Dotted globe map showing CargoMax trade lanes from Chennai to USA, Europe, Dubai, Colombo and Singapore",
    width: 1672,
    height: 942,
  },
  // Exact percentage coordinates matching the 6 orange hub markers on newglobe.webp
  hubs: [
    {
      id: "usa",
      code: "USA",
      city: "United States",
      role: "Destination",
      detail: "Transatlantic & East Coast gateway",
      x: 12.43,
      y: 37.12,
      placement: "above-right",
    },
    {
      id: "europe",
      code: "EUR",
      city: "Europe",
      role: "Destination",
      detail: "Direct corridor · Weekly sailings",
      x: 44.35,
      y: 24.53,
      placement: "above",
    },
    {
      id: "dubai",
      code: "DXB",
      city: "Dubai",
      role: "Destination",
      detail: "Middle East transshipment hub",
      x: 58.84,
      y: 43.12,
      placement: "above-left",
    },
    {
      id: "chennai",
      code: "MAA",
      city: "Chennai",
      role: "Origin Hub",
      detail: "Primary gateway · 24/7 desk",
      x: 67.46,
      y: 51.01,
      placement: "above-right",
      isOrigin: true,
    },
    {
      id: "colombo",
      code: "CMB",
      city: "Colombo",
      role: "Destination",
      detail: "South Asia feeder hub",
      x: 69.75,
      y: 57.55,
      placement: "below-left",
    },
    {
      id: "singapore",
      code: "SIN",
      city: "Singapore",
      role: "Destination",
      detail: "ASEAN consolidation gateway",
      x: 80.01,
      y: 62.25,
      placement: "below",
    },
  ],
  stats: [
    "06 regional hubs",
    "40+ weekly sailings",
    "128 partner lanes",
    "Network desk — 24/7 UTC",
  ],
};

export const servicesPreviewContent = {
  badge: "03 Services",
  title: "Every mode, one manifest. Your cargo, handled end to end.",
  summary:
    "Guaranteed space on the Europe-USA corridor, extended worldwide through vetted partner lanes — monitored and rerouted in real time from our network desk.",
  items: [
    {
      number: "01",
      title: "Ocean Freight",
      description:
        "FCL and LCL ocean consolidation with contracted carrier space and reliable port-to-port schedules.",
      image: "/images/services/ocean-freight-shipping.webp",
      alt: "Container ship transporting ocean freight across open water",
      to: "/services/sea-freight",
    },
    {
      number: "02",
      title: "Air Freight",
      description:
        "Priority air uplift on scheduled and charter capacity for time-critical shipments worldwide.",
      image: "/images/services/air.webp",
      alt: "Cargo aircraft flying over stacked shipping containers",
      to: "/services/air-freight",
    },
    {
      number: "03",
      title: "Warehousing",
      description:
        "Secure storage, palletization, inventory control, and distribution aligned with your dispatch schedule.",
      image: "/images/services/warehouse.webp",
      alt: "Logistics specialist moving palletized cargo inside a warehouse",
      to: "/services/warehousing",
    },
    {
      number: "04",
      title: "Customs Brokerage",
      description:
        "End-to-end import and export documentation, tariff classification, and compliant port clearance.",
      image: "/images/services/customs.webp",
      alt: "Customs officer inspecting cargo manifest at a container terminal",
      to: "/services/customs-brokerage",
    },
  ],
};

export const howWeWorkContent = {
  badge: "SEC / 04 How we work",
  title: "From quote to delivery in three moves.",
  summary:
    "A fixed sequence with no surprises — you'll know the status, the cost, and the ETA at every stage.",
  cta: {
    label: "Get a Quote",
    to: "/contact",
  },
  steps: [
    {
      step: "Step 01",
      title: "Plan",
      description:
        "Send us your shipment specs, and we’ll deliver a complete routing plan—covering transport mode, transit window, and total landed cost—within 24 business hours.",
      image: "/images/working/plan.webp",
      alt: "CargoMax specialists planning a shipment route and landed cost quote",
    },
    {
      step: "Step 02",
      title: "Move",
      description:
        "We secure cargo space, handle all paperwork, and complete pre-arrival customs clearance while you monitor every milestone in real time.",
      image: "/images/working/move.webp",
      alt: "Operations desk managing freight documentation and live shipment milestones",
    },
    {
      step: "Step 03",
      title: "Deliver",
      description:
        "Doorstep final-mile drop-off with verified proof of delivery, wrapped up in one clear, all-inclusive invoice with zero surprise fees.",
      image: "/images/working/deliver.webp",
      alt: "CargoMax delivery specialist capturing digital proof of delivery at the doorstep",
    },
  ],
};

export const trackingPlatformContent = {
  badge: "SEC / 05 The platform",
  title: "Every Container,\nOne Screen.",
  summary:
    "Track shipments across carriers in real time, pull customs documents in two clicks, and get exception alerts before they become delays. Your whole team, your whole supply chain, one login.",
  cta: {
    label: "Track Shipment",
    to: "/tracking",
  },
  image: {
    src: "/images/tracking-preview/shipment-status.webp",
    alt: "CargoMax shipment tracking panel showing container number, vessel, live position, customs clearance, ETA and schedule status",
    width: 1024,
    height: 764,
  },
};

const DEFAULT_FAQ_ANSWER =
  "In just a few hours—you won't have to wait a full working day. Tell us your origin, destination, commodity, and estimated cargo size, and our routing team will come back with clear options covering shipping mode, transit time, and an all-in landed cost rather than a bare freight quote.";

export const faqContent = {
  badge: "SEC / 06 FAQ",
  title: "Answers Before\nYou Ask.",
  summary:
    "The questions every new shipper sends us first. Anything else — your coordinator answers within the hour, day or night.",
  image: {
    src: "/images/answers/abua.webp",
    alt: "CargoMax logistics coordinator monitoring live container operations at a shipping port",
    width: 2752,
    height: 1536,
  },
  items: [
    {
      id: "Q—01",
      question: "How fast can you quote a new lane?",
      answer: DEFAULT_FAQ_ANSWER,
    },
    {
      id: "Q—02",
      question: "Do you handle customs clearance yourselves?",
      answer: DEFAULT_FAQ_ANSWER,
    },
    {
      id: "Q—03",
      question: "What happens if my cargo is delayed?",
      answer: DEFAULT_FAQ_ANSWER,
    },
    {
      id: "Q—04",
      question: "Can I track shipments across different carriers?",
      answer: DEFAULT_FAQ_ANSWER,
    },
  ],
};
