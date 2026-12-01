/**
 * Content and media config for the Services overview and individual service detail pages.
 */

export const servicesHeroContent = {
  badge: "02 Services",
  title: "Cargo that travels seamlessly according to your timeline.",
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

export const warehousingData = {
  hero: {
    badge: "SERVICES / 03 — WAREHOUSING",
    title: "Warehousing",
    summary:
      "At CargoMax, we provide state-of-the-art warehousing services that ensure your inventory is stored securely and managed efficiently. Our facilities are equipped to handle a variety of goods, offering flexible storage solutions tailored to your logistics needs. With our expert team and advanced technology, we guarantee optimal storage conditions and smooth distribution for your products.",
    image: {
      src: "images/broker/mk.jpg",
      alt: "CargoMax specialist managing palletized inventory inside a modern warehouse facility",
      width: 1200,
      height: 800,
    },
  },
  stats: [
    { value: "24/7", unit: "monitored", label: "Facility Security" },
    { value: "100", suffix: "%", unit: "real-time", label: "Inventory Tracking" },
    { value: "Flexible", unit: "scalable space", label: "Storage Plans" },
  ],
  overview: {
    badge: "SEC / 01 Overview",
    title: "What is Warehousing?",
    description:
      "Warehousing involves the storage of goods in a dedicated facility until they are ready to be shipped to their final destination. CargoMax’s warehousing solutions include inventory management, order fulfillment, and streamlined logistics to ensure that your products move seamlessly through the supply chain.",
  },
  features: {
    badge: "SEC / 02 Key features",
    title: "Key Features of Our Warehousing Service",
    label: "What's included",
    items: [
      {
        number: "01",
        title: "Advanced Storage Solutions",
        description:
          "Our warehouses are equipped with modern technology to store and manage your goods in optimal conditions, ensuring safety and quality.",
      },
      {
        number: "02",
        title: "Inventory Management",
        description:
          "Real-time tracking and management of your inventory to minimize losses and enhance supply chain efficiency.",
      },
      {
        number: "03",
        title: "Flexible Storage Options",
        description:
          "We offer customizable storage solutions to accommodate a wide range of products, including temperature-sensitive and high-value items.",
      },
      {
        number: "04",
        title: "Efficient Order Fulfillment",
        description:
          "Our dedicated team ensures quick and accurate order processing, picking, and packing for timely distribution.",
      },
      {
        number: "05",
        title: "Secure Facilities",
        description:
          "24/7 security and monitoring systems to protect your inventory from theft, damage, and other risks.",
      },
    ],
  },
  whyChoose: {
    badge: "SEC / 03 Why CargoMax",
    title: "Why Choose CargoMax for Your Warehousing Needs?",
    items: [
      {
        tag: "A—01",
        title: "Strategic Locations",
        description:
          "Our warehouses are strategically located to facilitate quick distribution and reduce transit times.",
      },
      {
        tag: "A—02",
        title: "Cost-Effective Solutions",
        description:
          "We provide flexible pricing models that help you optimize your storage costs and improve logistics efficiency.",
      },
      {
        tag: "A—03",
        title: "End-to-End Logistics Support",
        description:
          "From receiving inventory to dispatching orders, CargoMax offers comprehensive warehousing and logistics services.",
      },
      {
        tag: "A—04",
        title: "Scalable Operations",
        description:
          "Our warehousing solutions are designed to grow with your business, providing the flexibility you need to meet changing demands.",
      },
    ],
  },
  benefits: {
    badge: "SEC / 04 Business benefits",
    title: "How Our Warehousing Service Benefits Your Business",
    items: [
      {
        tag: "B—01",
        title: "Reduced Operational Costs",
        description:
          "Lower your logistics expenses by storing inventory closer to your markets, reducing shipping times and costs.",
      },
      {
        tag: "B—02",
        title: "Enhanced Supply Chain Efficiency",
        description:
          "Improve your supply chain performance with organized storage, faster order fulfillment, and efficient distribution.",
      },
      {
        tag: "B—03",
        title: "Peace of Mind",
        description:
          "Enjoy the assurance that your products are stored in a secure and well-managed facility with professional oversight.",
      },
    ],
  },
  closingCta: {
    title: "Get Started with CargoMax’s Warehousing Services",
    summary:
      "Optimize your logistics operations with CargoMax’s reliable warehousing solutions. Contact our team today to discover how we can help you streamline your inventory management and distribution processes.",
    ctaLabel: "Contact Our Team",
    ctaTo: "/contact",
  },
  sidebar: {
    highlightTag: "Dedicated storage & fulfillment",
    highlightTitle: "Secure, scalable warehousing aligned with your dispatch schedule",
    serviceName: "Warehousing",
  },
};
