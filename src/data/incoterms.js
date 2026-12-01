/**
 * Incoterm trade-term service pages under Sea Consolidation Services:
 * DDU, DDP, DAP, EXW, FOB, FCA, FAS, CFR, CIF.
 *
 * Images currently use placeholder `/images/services/ocean-freight-shipping.webp`
 * and can be swapped per term once dedicated visuals are provided.
 */

const PLACEHOLDER_IMAGE = {
  src: "/images/services/ocean-freight-shipping.webp",
  alt: "CargoMax sea consolidation container ship and port terminal",
  width: 1200,
  height: 800,
};

export const incotermsList = [
  {
    slug: "ddu",
    number: "01",
    code: "DDU",
    name: "Delivery Duty Unpaid",
    title: "DDU (Delivery Duty Unpaid) Services",
    subtitle: "Reliable International Shipping with CargoMax’s DDU Solutions",
    cardSummary:
      "CargoMax delivers your shipment to the destination country while the buyer handles import duties and customs taxes.",
    heroSummary:
      "At CargoMax, we understand the complexities involved in global logistics and international trade. Our DDU (Delivery Duty Unpaid) service offers a cost-effective solution for businesses that need to ship goods internationally while maintaining flexibility in managing customs duties and import taxes.",
    image: {
        src: "/images/services/ddu.webp",
        alt: "DDU Delivery Duty Unpaid international sea freight",
        width: 1200,
        height: 800,
  },
    overview:
      "DDU is an international shipping term where CargoMax arranges for the shipment and delivery of your goods to the destination country, but without handling the customs duties, taxes, or other import fees. Under DDU, the buyer is responsible for clearing the goods through customs and paying all applicable charges upon arrival.",
    riskTransfer:
      "When goods are placed at the buyer's disposal at the named destination",
    bestFor:
      "Exporters who want to control main freight and delivery up to the destination country while letting local buyers clear customs through their own import license.",
    sellerHandles: [
      "Export packaging, pickup, and origin inland haulage",
      "Export customs clearance and documentation",
      "Ocean freight and carriage to the destination country",
      "Transparent transit coordination up to destination handover",
    ],
    buyerHandles: [
      "Import customs clearance and regulatory filings",
      "Import duties, taxes, and other local import fees",
      "Unloading at the final named destination",
    ],
    features: [
      {
        number: "01",
        title: "Efficient Global Reach",
        description:
          "We manage the transportation of your goods from the point of origin to the destination country, ensuring timely and secure delivery.",
      },
      {
        number: "02",
        title: "Cost Savings",
        description:
          "By not pre-paying duties and taxes, your business can maintain greater control over costs and reduce financial risks.",
      },
      {
        number: "03",
        title: "Flexible Customs Handling",
        description:
          "The buyer has the flexibility to manage customs clearance and pay duties according to their local regulations.",
      },
      {
        number: "04",
        title: "Documentation Support",
        description:
          "CargoMax provides comprehensive shipping documentation to facilitate smoother customs procedures for the consignee.",
      },
      {
        number: "05",
        title: "Transparent Communication",
        description:
          "We keep you and the recipient informed at every step of the shipping process, ensuring complete visibility and control.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Simplified Logistics",
        description:
          "With CargoMax handling the transportation, your team can focus on core business operations while we manage the details of your shipment.",
      },
      {
        tag: "B—02",
        title: "Lower Shipping Costs",
        description:
          "You only pay for the shipping and handling fees without the need to cover duties or taxes upfront.",
      },
      {
        tag: "B—03",
        title: "Customs Compliance",
        description:
          "We guide the consignee through customs regulations, helping to avoid delays and additional charges.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Industry Expertise",
        description:
          "With years of experience in international logistics, our team understands the challenges of cross-border shipping and customs requirements.",
      },
      {
        tag: "A—02",
        title: "Global Network",
        description:
          "Our extensive network of partners ensures smooth transportation from your origin to the destination port, no matter where you are shipping to or from.",
      },
      {
        tag: "A—03",
        title: "Customer-Centric Service",
        description:
          "We tailor our solutions to meet the specific needs of your business, ensuring that your cargo reaches its destination with minimal hassle.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, London Gateway, Felixstowe, Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s DDU Services",
      summary:
        "Ready to optimize your international shipping with our reliable DDU solutions? Contact our logistics experts today to discuss your requirements and get a customized quote.",
    },
  },
  {
    slug: "ddp",
    number: "02",
    code: "DDP",
    name: "Delivery Duty Paid",
    title: "DDP (Delivery Duty Paid) Services",
    subtitle: "Seamless International Shipping with CargoMax’s DDP Solutions",
    cardSummary:
      "End-to-end delivery with transportation, customs clearance, duties, and taxes handled for a worry-free experience.",
    heroSummary:
      "At CargoMax, we offer comprehensive DDP (Delivery Duty Paid) services to simplify your global shipping needs. Our end-to-end solution ensures that your goods reach their destination with all duties, taxes, and customs clearance processes handled, providing a worry-free experience for both you and your customers.",
    image: {
        src: "/images/services/ddp.webp",
        alt: "DDP Delivery Duty Paid",
        width: 1200,
        height: 800,
  },
    overview:
      "DDP is an international shipping term where CargoMax takes full responsibility for delivering your goods to the recipient’s location, covering all the costs involved in the process, including transportation, customs clearance, duties, and taxes. With our DDP service, you can rest assured that your cargo will be delivered without any hidden costs or delays.",
    riskTransfer:
      "When cleared goods arrive ready for unloading at the recipient's named location",
    bestFor:
      "Businesses offering a turnkey, hassle-free buying experience where the overseas customer receives cargo at their doorstep with zero customs involvement.",
    sellerHandles: [
      "Origin pickup, export packing, and export customs clearance",
      "Main ocean carriage and destination port handling",
      "Import customs clearance, duties, and taxes",
      "Final-mile delivery to the recipient’s location",
    ],
    buyerHandles: [
      "Unloading the goods at the final delivery point",
      "Providing any buyer-specific import permits if required locally",
    ],
    features: [
      {
        number: "01",
        title: "Complete Control",
        description:
          "We manage every aspect of the shipment, from origin to final destination, ensuring smooth and timely delivery.",
      },
      {
        number: "02",
        title: "All-Inclusive Pricing",
        description:
          "With DDP, you won’t have to worry about unexpected costs. Duties, taxes, and customs fees are all included in the service, giving you full transparency.",
      },
      {
        number: "03",
        title: "Customs Expertise",
        description:
          "Our experienced team handles the complexities of customs clearance, ensuring that your cargo complies with all regulations in the destination country.",
      },
      {
        number: "04",
        title: "Hassle-Free Process",
        description:
          "The recipient receives the goods without the need to deal with customs procedures or additional payments, making the process straightforward and convenient.",
      },
      {
        number: "05",
        title: "Global Network",
        description:
          "CargoMax’s extensive global network ensures your goods are transported efficiently, reaching international markets with ease.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Enhanced Customer Satisfaction",
        description:
          "By delivering goods directly to your customer’s door without additional costs or complications, you provide a superior experience that can boost customer loyalty.",
      },
      {
        tag: "B—02",
        title: "Reduced Risk",
        description:
          "All potential risks related to customs clearance, taxes, and duties are managed by our team, minimizing delays and unexpected expenses.",
      },
      {
        tag: "B—03",
        title: "Faster Delivery Times",
        description:
          "With streamlined customs procedures, your shipments move faster through the logistics chain, reducing overall transit time.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Reliable Expertise",
        description:
          "With years of experience in international logistics, CargoMax provides reliable DDP solutions that ensure your shipments reach their destinations efficiently.",
      },
      {
        tag: "A—02",
        title: "Proactive Communication",
        description:
          "We keep you informed at every stage of the shipment, so you always know where your cargo is and when it will arrive.",
      },
      {
        tag: "A—03",
        title: "Tailored Solutions",
        description:
          "We understand that every business has unique needs, which is why we customize our DDP services to fit your specific requirements.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, UK (London Gateway, Felixstowe), Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s DDP Services",
      summary:
        "Let CargoMax simplify your global shipping with our all-inclusive DDP solutions. Reach out to our logistics experts today to learn how we can help you deliver excellence across borders.",
    },
  },
  {
    slug: "dap",
    number: "03",
    code: "DAP",
    name: "Delivered At Place",
    title: "DAP (Delivered At Place) Services",
    subtitle: "Reliable Shipping Solutions with CargoMax’s DAP Services",
    cardSummary:
      "We manage all transportation from origin to the agreed destination, while the buyer handles import clearance and duties.",
    heroSummary:
      "CargoMax offers DAP (Delivered At Place) services designed to streamline the shipping process, ensuring your goods are delivered to a specific location of your choice with minimal hassle. Our expertise in handling all logistics from origin to the agreed destination ensures your shipments arrive on time and in perfect condition.",
    image: {
        src: "/images/services/dap.webp",
        alt: "DAP Delivery At Place",
        width: 1200,
        height: 800,
  },
    overview:
      "DAP is an international shipping term where CargoMax takes care of all transportation arrangements to deliver your goods to the specified location in the destination country. The buyer is only responsible for handling customs clearance and paying any duties or taxes upon arrival. This service provides greater control over the delivery process while minimizing the logistics burden on your end.",
    riskTransfer:
      "When goods arrive at the specified destination ready for unloading",
    bestFor:
      "Shippers who want full control over international and inland transport while allowing the importer to manage local duties and tax recovery.",
    sellerHandles: [
      "Pickup at origin and export customs clearance",
      "Ocean freight and destination terminal handling",
      "Inland transport to the specified destination location",
    ],
    buyerHandles: [
      "Import customs clearance upon arrival",
      "Import duties and applicable local taxes",
      "Unloading the shipment at the agreed destination",
    ],
    features: [
      {
        number: "01",
        title: "Comprehensive Delivery",
        description:
          "We manage the entire transportation journey, from pickup at the origin to the designated location in the destination country.",
      },
      {
        number: "02",
        title: "Clear Responsibilities",
        description:
          "CargoMax covers the logistics, while the buyer handles customs clearance and any import duties or taxes.",
      },
      {
        number: "03",
        title: "Timely Deliveries",
        description:
          "We prioritize punctual delivery, ensuring your goods reach their destination as planned.",
      },
      {
        number: "04",
        title: "Detailed Documentation",
        description:
          "We provide all necessary shipping documents to facilitate smooth customs clearance and delivery.",
      },
      {
        number: "05",
        title: "Global Reach",
        description:
          "With our extensive logistics network, we deliver to various locations worldwide with unmatched efficiency.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Simplified Shipping",
        description:
          "Let CargoMax handle the logistics of transporting your goods, while you focus on your core business.",
      },
      {
        tag: "B—02",
        title: "Cost Control",
        description:
          "The responsibility for duties and taxes falls to the buyer, offering greater flexibility in managing costs.",
      },
      {
        tag: "B—03",
        title: "Reliable Service",
        description:
          "Our commitment to transparency and communication ensures a seamless shipping experience from start to finish.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Proven Expertise",
        description:
          "With years of experience in international shipping, CargoMax offers reliable DAP services to businesses of all sizes.",
      },
      {
        tag: "A—02",
        title: "End-to-End Support",
        description:
          "Our team provides guidance at every step, from preparing your shipment to tracking its progress and managing delivery.",
      },
      {
        tag: "A—03",
        title: "Custom Solutions",
        description:
          "We understand that every shipment is unique, which is why we tailor our services to match your specific needs.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, UK (London Gateway, Felixstowe), Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s DAP Services",
      summary:
        "Experience hassle-free shipping with CargoMax’s Delivered At Place (DAP) services. Contact our logistics team today to find out how we can help you reach your international markets with ease.",
    },
  },
  {
    slug: "exw",
    number: "04",
    code: "EXW",
    name: "Ex Works",
    title: "EXW (Ex Works) Services",
    subtitle: "Seamless Shipping Solutions with CargoMax’s EXW Services",
    cardSummary:
      "Goods are made available at the seller’s premises while the buyer controls pickup, export clearance, and onward shipping.",
    heroSummary:
      "At CargoMax, we provide comprehensive EXW (Ex Works) services that empower your business by giving you control over your shipments right from the point of origin. With our expertise in logistics, we facilitate the smooth handover of goods at the seller’s premises, ensuring a hassle-free transition for your supply chain operations.",
    image: {
        src: "/images/services/exw.webp",
        alt: "EXW (Ex Works) Services ",
        width: 1200,
        height: 800,
  },
    overview:
      "EXW is an international shipping term where the seller makes the goods available at their premises (factory, warehouse, etc.), and the buyer is responsible for all costs and logistics associated with transporting the goods to their final destination. This includes loading, shipping, customs clearance, duties, and delivery.",
    riskTransfer:
      "At the seller's premises once goods are made available for pickup",
    bestFor:
      "Importers who want complete control over carrier selection, consolidation, freight rates, and end-to-end visibility from the supplier's factory floor.",
    sellerHandles: [
      "Making goods packed and available at their factory or warehouse",
      "Providing basic commercial invoice and packing list",
    ],
    buyerHandles: [
      "Loading at the seller’s premises and origin inland transport",
      "Export customs clearance, ocean shipping, and documentation",
      "Import customs clearance, duties, and final delivery",
    ],
    features: [
      {
        number: "01",
        title: "Complete Control",
        description:
          "The buyer has full control over the logistics process, from pickup at the seller’s location to delivery at the final destination.",
      },
      {
        number: "02",
        title: "Flexible Shipping Options",
        description:
          "You can choose the carriers, routes, and methods that best suit your business needs.",
      },
      {
        number: "03",
        title: "Cost-Efficiency",
        description:
          "By managing the entire logistics process, you can potentially reduce transportation costs and streamline supply chain operations.",
      },
      {
        number: "04",
        title: "Detailed Documentation",
        description:
          "We assist in preparing all necessary shipping documents to ensure a smooth and compliant logistics journey.",
      },
      {
        number: "05",
        title: "Global Reach",
        description:
          "CargoMax’s international network makes it easy for you to manage shipments from anywhere in the world.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Transparency",
        description:
          "You have a clear understanding of all the costs involved in the logistics process, allowing for better budget control.",
      },
      {
        tag: "B—02",
        title: "Greater Flexibility",
        description:
          "With full responsibility for shipping, you can choose the most cost-effective and efficient methods to suit your timeline.",
      },
      {
        tag: "B—03",
        title: "Reliable Support",
        description:
          "CargoMax provides guidance and support at every step to ensure your shipment is handled according to best practices.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Logistics Expertise",
        description:
          "Our experienced team is well-versed in the intricacies of EXW shipping, ensuring a smooth start to your logistics journey.",
      },
      {
        tag: "A—02",
        title: "Global Solutions",
        description:
          "We offer tailored logistics solutions that meet your specific needs, regardless of the origin or destination of your goods.",
      },
      {
        tag: "A—03",
        title: "End-to-End Assistance",
        description:
          "From preparing the necessary documents to providing logistics advice, CargoMax is your partner in successful global trade.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, London Gateway, Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s EXW Services",
      summary:
        "Take control of your international shipments with CargoMax’s reliable EXW solutions. Contact our logistics team today to learn how we can help streamline your supply chain operations.",
    },
  },
  {
    slug: "fob",
    number: "05",
    code: "FOB",
    name: "Free On Board",
    title: "FOB (Free On Board) Services",
    subtitle: "Efficient Shipping Solutions with CargoMax’s FOB Services",
    cardSummary:
      "We transport cargo to the port of shipment and load it onto the vessel; risk and ocean freight transfer to the buyer on board.",
    heroSummary:
      "At CargoMax, we offer reliable FOB (Free On Board) services to facilitate your international trade. Our expertise ensures that your goods are safely delivered to the shipping port, ready for transit to their final destination. We handle all the logistics up to the loading of the cargo onto the vessel, providing a seamless experience for your business.",
    image: {
        src: "/images/services/fob.webp",
        alt: "FOB (Free On Board) Services ",
        width: 1200,
        height: 800,
  },
    overview:
      "FOB is an international shipping term where the seller is responsible for transporting the goods to the port of shipment and loading them onto the vessel. Once the cargo is on board, all risks and costs transfer to the buyer, who is then responsible for transportation, insurance, and any further costs.",
    riskTransfer:
      "Once cargo is loaded on board the vessel at the port of shipment",
    bestFor:
      "Importers and exporters who want clear port-of-loading handover while letting the buyer manage main ocean freight and insurance.",
    sellerHandles: [
      "Origin transport to the port of shipment",
      "Export customs clearance and compliance documentation",
      "Loading cargo safely onto the vessel",
    ],
    buyerHandles: [
      "Main ocean transportation and carrier booking",
      "Marine cargo insurance",
      "Destination port clearance, duties, and onward costs",
    ],
    features: [
      {
        number: "01",
        title: "Secure Transportation",
        description:
          "We ensure safe handling and transport of your cargo from your premises to the port of departure.",
      },
      {
        number: "02",
        title: "Loading Efficiency",
        description:
          "CargoMax takes care of loading your goods onto the vessel, reducing the risks of damage during the process.",
      },
      {
        number: "03",
        title: "Cost Transparency",
        description:
          "Once the goods are loaded, all responsibilities, risks, and costs shift to the buyer, providing clear cost allocation.",
      },
      {
        number: "04",
        title: "Comprehensive Documentation",
        description:
          "We handle all necessary shipping documents to ensure a smooth and compliant export process.",
      },
      {
        number: "05",
        title: "Global Port Network",
        description:
          "Our extensive network ensures easy access to major ports worldwide, facilitating international trade with efficiency.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Cost-Effective Shipping",
        description:
          "With FOB, you only bear the costs up to the loading of the goods, giving you more control over your logistics expenses.",
      },
      {
        tag: "B—02",
        title: "Reduced Risk",
        description:
          "By handling the critical loading phase, we minimize potential damage risks to your cargo during transit.",
      },
      {
        tag: "B—03",
        title: "Streamlined Process",
        description:
          "CargoMax manages the complexities of port operations, ensuring a smooth transition of goods from your facility to the vessel.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Industry Expertise",
        description:
          "Our team is well-versed in handling FOB shipments, providing a reliable and efficient service to meet your international shipping needs.",
      },
      {
        tag: "A—02",
        title: "End-to-End Support",
        description:
          "From pickup to port loading, we offer full support and clear communication to keep your shipping process on track.",
      },
      {
        tag: "A—03",
        title: "Tailored Solutions",
        description:
          "We customize our FOB services to match your specific requirements, ensuring that your logistics run smoothly.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, UK (London Gateway, Felixstowe), Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s FOB Services",
      summary:
        "Experience the efficiency of CargoMax’s Free On Board (FOB) services for your international shipments. Contact our logistics team today to learn how we can help streamline your supply chain.",
    },
  },
  {
    slug: "fca",
    number: "06",
    code: "FCA",
    name: "Free Carrier",
    title: "FCA (Free Carrier) Services",
    subtitle: "Flexible Logistics Solutions with CargoMax’s FCA Services",
    cardSummary:
      "Goods are delivered export-cleared to the agreed carrier or terminal, giving the buyer control over onward logistics.",
    heroSummary:
      "CargoMax offers FCA (Free Carrier) services that provide flexible and efficient options for your international shipments. Our expertise ensures that your goods are delivered to the designated carrier or location with precision, giving you control over the subsequent logistics process.",
    image: {
        src: "/images/services/fc.webp",
        alt: "FCA (Free Carrier) Services ",
        width: 1200,
        height: 800,
  },
    overview:
      "FCA is an international shipping term where the seller is responsible for delivering the goods to a specific carrier, location, or terminal, as agreed upon by both parties. Once the cargo is delivered to the carrier, all risks and costs transfer to the buyer, who is then responsible for transportation, insurance, and any further expenses.",
    riskTransfer:
      "Once the cargo is handed over to the designated carrier or terminal",
    bestFor:
      "Containerized LCL/FCL shipments where cargo is consolidated at an agreed CFS, terminal, or carrier facility.",
    sellerHandles: [
      "Export packaging and export documentation",
      "Delivery to the agreed carrier, location, or terminal",
    ],
    buyerHandles: [
      "Main transportation from the designated carrier handover",
      "Cargo insurance and destination terminal charges",
      "Import clearance and further delivery expenses",
    ],
    features: [
      {
        number: "01",
        title: "Tailored Delivery",
        description:
          "We deliver your goods to the specified carrier or terminal, ensuring they are ready for onward shipment.",
      },
      {
        number: "02",
        title: "Clear Cost Allocation",
        description:
          "The buyer assumes responsibility for all logistics costs once the goods are handed over to the carrier.",
      },
      {
        number: "03",
        title: "Efficient Handling",
        description:
          "CargoMax guarantees secure handling and delivery to the carrier, minimizing potential risks.",
      },
      {
        number: "04",
        title: "Comprehensive Documentation",
        description:
          "We provide all necessary shipping documents to ensure a smooth and compliant transfer of goods.",
      },
      {
        number: "05",
        title: "Global Connectivity",
        description:
          "Our extensive logistics network ensures reliable delivery to carriers at various locations worldwide.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Control Over Logistics",
        description:
          "By choosing the carrier and managing subsequent transport, you have greater control over your shipping costs and timelines.",
      },
      {
        tag: "B—02",
        title: "Reduced Risks",
        description:
          "CargoMax handles the critical phase of delivering goods to the carrier, ensuring your cargo is secure and properly documented.",
      },
      {
        tag: "B—03",
        title: "Cost-Effective Solutions",
        description:
          "Our flexible approach allows you to optimize costs by selecting the most efficient transport methods.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Expert Handling",
        description:
          "With years of experience in logistics, our team provides reliable and professional FCA services tailored to your business needs.",
      },
      {
        tag: "A—02",
        title: "Global Reach",
        description:
          "We ensure that your goods reach the designated carrier or terminal quickly and efficiently, regardless of the origin or destination.",
      },
      {
        tag: "A—03",
        title: "End-to-End Support",
        description:
          "From preparing documentation to coordinating with carriers, we offer comprehensive support to streamline your logistics process.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, London Gateway, Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s FCA Services",
      summary:
        "Optimize your supply chain with CargoMax’s Free Carrier (FCA) solutions. Contact our logistics experts today to discover how we can support your global shipping needs with precision and efficiency.",
    },
  },
  {
    slug: "fas",
    number: "07",
    code: "FAS",
    name: "Free Alongside Ship",
    title: "FAS (Free Alongside Ship) Services",
    subtitle: "Reliable Shipping Solutions with CargoMax’s FAS Services",
    cardSummary:
      "Cargo is delivered to the port and positioned alongside the vessel; loading, ocean freight, and insurance transfer to the buyer.",
    heroSummary:
      "CargoMax offers FAS (Free Alongside Ship) services to ensure your goods are safely delivered right up to the port, alongside the vessel. Our meticulous handling and logistics expertise guarantee that your cargo is positioned efficiently for easy loading onto the ship, providing a seamless transition for your international trade.",
    image: {
        src: "/images/services/fas.webp",
        alt: "FAS (Free Alondside Ship) Services ",
        width: 1200,
        height: 800,
  },
    overview:
      "FAS is an international shipping term where the seller is responsible for delivering the goods to a specific port and placing them alongside the vessel. From this point onwards, all costs, risks, and responsibilities for loading, transportation, and insurance transfer to the buyer.",
    riskTransfer:
      "When goods are placed alongside the vessel at the named port of shipment",
    bestFor:
      "Bulk, oversized, or project cargo where the buyer arranges specialized vessel loading, craneage, and ocean freight.",
    sellerHandles: [
      "Origin transport to the port of shipment",
      "Required export documentation and clearance",
      "Placing cargo alongside the nominated vessel on the dock",
    ],
    buyerHandles: [
      "Loading cargo onto the vessel",
      "Ocean transportation and cargo insurance",
      "Destination discharge, import clearance, and onward delivery",
    ],
    features: [
      {
        number: "01",
        title: "Port Delivery",
        description:
          "We ensure your goods are delivered directly to the dock, positioned alongside the vessel for smooth loading.",
      },
      {
        number: "02",
        title: "Efficient Handling",
        description:
          "CargoMax’s professional team oversees the handling of your cargo at the port to ensure it is ready for shipment.",
      },
      {
        number: "03",
        title: "Cost Allocation",
        description:
          "All risks and costs transfer to the buyer once the cargo is placed alongside the vessel, providing clear cost separation.",
      },
      {
        number: "04",
        title: "Comprehensive Documentation",
        description:
          "We handle all required documentation to facilitate a smooth export process and reduce potential delays.",
      },
      {
        number: "05",
        title: "Global Network",
        description:
          "Our extensive reach ensures delivery to major ports worldwide, allowing for efficient international trade.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Seamless Shipping",
        description:
          "We manage the critical phase of getting your cargo to the port, positioned perfectly for loading onto the vessel.",
      },
      {
        tag: "B—02",
        title: "Reduced Risk",
        description:
          "By delivering the goods alongside the vessel, we minimize handling risks at the most crucial point in the shipping process.",
      },
      {
        tag: "B—03",
        title: "Optimized Costs",
        description:
          "The clear allocation of costs and responsibilities allows you to better manage your logistics expenses.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Trusted Expertise",
        description:
          "With years of experience in logistics, CargoMax ensures that your goods reach the port efficiently and are ready for shipment.",
      },
      {
        tag: "A—02",
        title: "End-to-End Support",
        description:
          "We provide guidance and coordination at every stage, from pickup to port delivery, for a hassle-free experience.",
      },
      {
        tag: "A—03",
        title: "Tailored Solutions",
        description:
          "Our FAS services are customized to fit your specific requirements, making international trade smoother for your business.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, UK (London Gateway, Felixstowe), Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s FAS Services",
      summary:
        "Ensure your cargo is positioned perfectly for shipment with CargoMax’s Free Alongside Ship (FAS) solutions. Contact our logistics team today to learn how we can simplify your international shipping needs.",
    },
  },
  {
    slug: "cfr",
    number: "08",
    code: "CFR",
    name: "Cost and Freight",
    title: "CFR (Cost and Freight) Services",
    subtitle: "Comprehensive Shipping Solutions with CargoMax’s CFR Services",
    cardSummary:
      "Seller covers ocean freight charges to the destination port while risk transfers once loaded on board at origin.",
    heroSummary:
      "At CargoMax, we offer CFR (Cost and Freight) services designed to simplify your international shipping process. Our expertise ensures that your goods are safely transported from the port of origin to the destination port, with all freight charges covered by us, providing you with a reliable and efficient solution for global trade.",
    image: {
        src: "/images/services/caf.webp",
        alt: "CFR (Cost and Freight) Services",
        width: 1200,
        height: 800,
  },
    overview:
      "CFR is an international shipping term where the seller is responsible for the cost of transporting the goods to the port of destination. While the seller covers the freight charges, the risk and responsibility for the goods transfer to the buyer once the cargo is loaded onto the vessel at the port of origin.",
    riskTransfer:
      "Once cargo is loaded onto the vessel at the port of origin",
    bestFor:
      "Exporters who want to bundle ocean freight into their sales price while allowing the buyer to arrange their own marine insurance.",
    sellerHandles: [
      "Origin transport and export shipping documentation",
      "Main ocean freight charges to the destination port",
    ],
    buyerHandles: [
      "Cargo insurance during ocean transit",
      "Destination port discharge, customs clearance, and duties",
      "Onward inland delivery from the destination port",
    ],
    features: [
      {
        number: "01",
        title: "Freight Cost Coverage",
        description:
          "CargoMax handles all shipping costs from the port of origin to the destination port, giving you a clear and predictable expense.",
      },
      {
        number: "02",
        title: "Reliable Transport",
        description:
          "We ensure your goods are securely transported on the best available vessels, minimizing risks and delays.",
      },
      {
        number: "03",
        title: "Seamless Documentation",
        description:
          "Our team provides all necessary shipping documents to ensure smooth customs clearance at the destination port.",
      },
      {
        number: "04",
        title: "Risk Transfer",
        description:
          "Once the cargo is on board, the responsibility for any potential risks shifts to the buyer, providing clarity on liabilities.",
      },
      {
        number: "05",
        title: "Global Network",
        description:
          "With a strong presence at major international ports, we offer efficient and reliable delivery to destinations worldwide.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Cost Control",
        description:
          "By covering the freight charges, you can manage your shipping budget more effectively and avoid unexpected expenses.",
      },
      {
        tag: "B—02",
        title: "Smooth Operations",
        description:
          "CargoMax manages the complex logistics of transporting goods by sea, ensuring a streamlined and hassle-free process.",
      },
      {
        tag: "B—03",
        title: "Greater Flexibility",
        description:
          "Once the cargo is on board, the buyer has the freedom to arrange for insurance and handle all responsibilities at the destination port.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Expert Shipping Solutions",
        description:
          "With years of experience in global logistics, CargoMax provides reliable CFR services tailored to your business needs.",
      },
      {
        tag: "A—02",
        title: "Global Reach",
        description:
          "We have established partnerships with leading carriers to offer competitive shipping rates and timely delivery across international markets.",
      },
      {
        tag: "A—03",
        title: "End-to-End Support",
        description:
          "From cargo preparation to port delivery, we provide full support to ensure your goods reach their destination smoothly.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, London Gateway, Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s CFR Services",
      summary:
        "Optimize your international shipping with CargoMax’s Cost and Freight (CFR) solutions. Contact our logistics team today to discover how we can help streamline your global trade operations with precision and reliability.",
    },
  },
  {
    slug: "cif",
    number: "09",
    code: "CIF",
    name: "Cost, Insurance, and Freight",
    title: "CIF (Cost, Insurance, and Freight) Services",
    subtitle: "Comprehensive Shipping Solutions with CargoMax’s CIF Services",
    cardSummary:
      "Covers export clearance, ocean freight, and marine insurance coverage up to the destination port.",
    heroSummary:
      "At CargoMax, we provide reliable CIF (Cost, Insurance, and Freight) services that cover the complete shipping process, from transportation to insurance, ensuring your goods arrive safely at the destination port. Our expertise guarantees a seamless logistics experience, providing peace of mind for your international trade.",
    image: {
        src: "/images/services/cif.webp",
        alt: "CIF (Cost, Insurance, and Freight) Services",
        width: 1200,
        height: 800,
  },
    overview:
      "CIF is an international shipping term where the seller is responsible for the cost of transporting the goods to the destination port, including freight charges and insurance. The insurance coverage protects the goods during transit, giving you added security against potential risks. Once the cargo reaches the destination port, all risks and responsibilities transfer to the buyer.",
    riskTransfer:
      "Once cargo is loaded on board at origin / handover upon arrival at destination port",
    bestFor:
      "Importers and letter-of-credit (L/C) trade transactions that require insured ocean freight arranged cleanly up to the destination port.",
    sellerHandles: [
      "Origin transport and export shipping documentation",
      "Ocean freight charges to the destination port",
      "Marine cargo insurance coverage during transit",
    ],
    buyerHandles: [
      "Destination port discharge and terminal charges",
      "Import customs clearance, duties, and taxes",
      "Onward delivery from the destination port",
    ],
    features: [
      {
        number: "01",
        title: "Freight and Insurance Coverage",
        description:
          "CargoMax handles both the shipping costs and insurance, ensuring your goods are protected throughout the journey.",
      },
      {
        number: "02",
        title: "Secure Transport",
        description:
          "We use trusted carriers and vessels to deliver your cargo safely to the destination port.",
      },
      {
        number: "03",
        title: "Comprehensive Documentation",
        description:
          "We manage all required shipping documents to facilitate smooth customs clearance and reduce delays.",
      },
      {
        number: "04",
        title: "Risk Transfer",
        description:
          "While the seller covers costs up to the destination port, the buyer assumes responsibility for the goods upon arrival.",
      },
      {
        number: "05",
        title: "Global Network",
        description:
          "Our strong international presence ensures efficient delivery to key global markets.",
      },
    ],
    benefits: [
      {
        tag: "B—01",
        title: "Risk Mitigation",
        description:
          "The inclusion of insurance provides financial protection against potential damages or losses during transit.",
      },
      {
        tag: "B—02",
        title: "Cost Transparency",
        description:
          "All freight and insurance expenses are covered upfront, making it easier to manage your budget.",
      },
      {
        tag: "B—03",
        title: "Hassle-Free Process",
        description:
          "CargoMax takes care of the logistics from start to finish, allowing you to focus on your core business.",
      },
    ],
    whyChoose: [
      {
        tag: "A—01",
        title: "Trusted Expertise",
        description:
          "With extensive experience in global shipping, CargoMax ensures your goods are delivered safely and on time.",
      },
      {
        tag: "A—02",
        title: "End-to-End Support",
        description:
          "We offer full assistance, from preparing shipping documents to coordinating insurance and logistics.",
      },
      {
        tag: "A—03",
        title: "Customized Solutions",
        description:
          "Our CIF services are tailored to meet your specific shipping requirements, providing flexibility and control.",
      },
    ],
    destinations: [
      { region: "Europe", ports: "Hamburg, Rotterdam, London Gateway, Genoa" },
      { region: "Middle East", ports: "Jebel Ali" },
      { region: "Asia", ports: "Singapore, Colombo, Shanghai, Busan" },
    ],
    closingCta: {
      title: "Get Started with CargoMax’s CIF Services",
      summary:
        "Secure your international shipments with CargoMax’s Cost, Insurance, and Freight (CIF) solutions. Contact our logistics team today to learn how we can provide comprehensive coverage and reliable delivery for your global trade.",
    },
  },
];

export const incotermsBySlug = Object.fromEntries(
  incotermsList.map((item) => [item.slug, item])
);
