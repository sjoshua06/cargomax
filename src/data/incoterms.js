/**
 * Incoterm trade-term service pages under Sea Consolidation Services:
 * DDU, DDP, DAP, EXW, FOB, FCA, FAS, CFR, CIF.
 *
 * Images currently use placeholder `/images/services/ocean-freight-shipping.png`
 * and can be swapped per term once dedicated visuals are provided.
 */

const PLACEHOLDER_IMAGE = {
  src: "/images/services/ocean-freight-shipping.png",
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
    title: "DDU — Delivery Duty Unpaid",
    cardSummary:
      "CargoMax delivers your shipment to the named destination country while the buyer handles import duties and customs taxes.",
    heroSummary:
      "End-to-end ocean transport to the destination country, leaving import customs clearance and duty settlement to the consignee.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Delivery Duty Unpaid (DDU), the seller arranges and pays for all carriage and export formalities up to the named destination place, while the buyer takes responsibility for import customs clearance, duties, and local taxes upon arrival.",
    riskTransfer: "When goods are placed at the buyer's disposal at the named destination",
    bestFor:
      "Exporters who want to control main freight and delivery up to the destination country while letting local buyers clear customs through their own import license.",
    sellerHandles: [
      "Export packaging, pickup, and origin inland haulage",
      "Export customs clearance and documentation",
      "Ocean freight and carriage to the destination place",
      "Transit coordination up to destination handover",
    ],
    buyerHandles: [
      "Import customs clearance and regulatory filings",
      "Import duties, GST/VAT, and local taxes",
      "Unloading at the final named destination",
    ],
    cargoMaxSupport:
      "CargoMax coordinates origin CFS consolidation, ocean carriage, and pre-arrival documentation so your buyer's customs broker can clear cargo without port delays.",
  },
  {
    slug: "ddp",
    number: "02",
    code: "DDP",
    name: "Delivery Duty Paid",
    title: "DDP — Delivery Duty Paid",
    cardSummary:
      "Complete door-to-door delivery with export, ocean freight, import customs clearance, and duties handled under one roof.",
    heroSummary:
      "Maximum convenience for your buyer — CargoMax manages origin pickup, ocean freight, import clearance, and duty-paid final delivery.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Delivery Duty Paid (DDP), the seller bears full responsibility for delivering the goods cleared for import to the buyer's named destination, including all freight, insurance, customs formalities, and import duties.",
    riskTransfer: "When cleared goods arrive ready for unloading at the buyer's named place",
    bestFor:
      "Businesses offering a turnkey, hassle-free buying experience where the overseas customer receives cargo at their doorstep with zero customs involvement.",
    sellerHandles: [
      "Origin pickup, export packing, and export customs clearance",
      "Main ocean carriage and destination port handling",
      "Import customs clearance, duties, and taxes",
      "Final-mile delivery to the buyer's named premises",
    ],
    buyerHandles: [
      "Unloading the goods at the final delivery point",
      "Providing any buyer-specific import permits if required locally",
    ],
    cargoMaxSupport:
      "With our global agent network and in-house customs expertise, CargoMax manages both export and import clearances seamlessly for predictable landed costs.",
  },
  {
    slug: "dap",
    number: "03",
    code: "DAP",
    name: "Delivered at Place",
    title: "DAP — Delivered at Place",
    cardSummary:
      "We manage transit right up to the buyer's named destination, ready for unloading, with import clearance handled by the buyer.",
    heroSummary:
      "Reliable door-to-port or door-to-warehouse delivery where CargoMax handles transport up to arrival at the named destination.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Delivered at Place (DAP), the seller is responsible for all transport costs and risks until the cargo arrives at the agreed destination and is ready for unloading. The buyer handles import customs clearance and duties.",
    riskTransfer: "When goods arrive on the delivering vehicle ready for unloading at the named place",
    bestFor:
      "Shippers who want full control over international and inland transport while allowing the importer to manage local duties and tax recovery.",
    sellerHandles: [
      "Origin pickup and export customs clearance",
      "Ocean freight and destination terminal handling",
      "Inland transport to the named destination place",
    ],
    buyerHandles: [
      "Import customs clearance, duties, and taxes",
      "Unloading the shipment at the named destination",
    ],
    cargoMaxSupport:
      "CargoMax coordinates multimodal sea-to-road handoffs and provides early arrival notices so import clearance completes before final delivery.",
  },
  {
    slug: "exw",
    number: "04",
    code: "EXW",
    name: "Ex Works",
    title: "EXW — Ex Works",
    cardSummary:
      "Goods are made available at the seller's premises while CargoMax manages pickup, export clearance, and onward shipping.",
    heroSummary:
      "Factory-gate pickup and full logistics execution when you buy on Ex Works terms and need reliable export-to-import control.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Ex Works (EXW), the seller's obligation ends once the goods are packed and made available at their factory or warehouse. The buyer (and their forwarder) arranges loading, export clearance, ocean freight, and destination delivery.",
    riskTransfer: "At the seller's premises once goods are placed at the buyer's disposal",
    bestFor:
      "Importers who want complete control over carrier selection, consolidation, freight rates, and end-to-end visibility from the supplier's factory floor.",
    sellerHandles: [
      "Making goods packed and ready at their factory or warehouse",
      "Providing basic commercial invoice and packing list",
    ],
    buyerHandles: [
      "Loading at the seller's premises and origin inland transport",
      "Export customs clearance and CFS consolidation",
      "Ocean freight, marine insurance, and import clearance",
    ],
    cargoMaxSupport:
      "CargoMax acts as your single point of contact from factory pickup through CFS consolidation, export customs, ocean transit, and final delivery.",
  },
  {
    slug: "fob",
    number: "05",
    code: "FOB",
    name: "Free on Board",
    title: "FOB — Free on Board",
    cardSummary:
      "Seller clears cargo for export and loads it onto the vessel at the named port; buyer controls main ocean freight from there.",
    heroSummary:
      "The standard sea-freight term balancing origin export handling by the seller with buyer-controlled ocean freight and carrier rates.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Free on Board (FOB), the seller delivers the goods cleared for export on board the vessel nominated by the buyer at the named port of shipment. Once loaded on board, cost and risk transfer to the buyer.",
    riskTransfer: "Once cargo is loaded on board the vessel at the port of shipment",
    bestFor:
      "Importers and exporters who want clear port-of-loading handover while letting the buyer leverage their own freight forwarder and ocean contracts.",
    sellerHandles: [
      "Origin transport to the port of shipment",
      "Export customs clearance and port handling",
      "Loading cargo onto the nominated vessel",
    ],
    buyerHandles: [
      "Nominating the vessel and booking main ocean freight",
      "Ocean freight charges and marine insurance",
      "Destination port charges, import clearance, and final delivery",
    ],
    cargoMaxSupport:
      "Whether you are exporting FOB from India's major ports or importing FOB worldwide, CargoMax coordinates CFS stuffing, customs, and vessel bookings cleanly.",
  },
  {
    slug: "fca",
    number: "06",
    code: "FCA",
    name: "Free Carrier",
    title: "FCA — Free Carrier",
    cardSummary:
      "Seller delivers export-cleared cargo to CargoMax at a named CFS, terminal, or warehouse for seamless sea consolidation.",
    heroSummary:
      "Flexible origin handover at a named CFS or carrier facility — ideal for containerized and LCL sea consolidation shipments.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Free Carrier (FCA), the seller clears the goods for export and hands them over to the carrier or forwarder nominated by the buyer at a named place (such as a Container Freight Station or warehouse).",
    riskTransfer: "When goods are handed over to the nominated carrier at the named place",
    bestFor:
      "Containerized LCL/FCL shipments where cargo is consolidated at an inland CFS or port terminal rather than loaded directly onto a vessel by the seller.",
    sellerHandles: [
      "Export packaging and export customs clearance",
      "Delivery to the named CFS, terminal, or carrier premises",
    ],
    buyerHandles: [
      "Main ocean carriage from the named handover point",
      "Marine insurance and destination terminal charges",
      "Import customs clearance and final delivery",
    ],
    cargoMaxSupport:
      "CargoMax operates across key CFS hubs in Chennai, Tuticorin, Mumbai, and Bangalore to receive FCA cargo, consolidate containers, and manage onward sailing.",
  },
  {
    slug: "fas",
    number: "07",
    code: "FAS",
    name: "Free Alongside Ship",
    title: "FAS — Free Alongside Ship",
    cardSummary:
      "Seller places export-cleared cargo alongside the vessel at the port of shipment; buyer manages vessel loading and ocean transit.",
    heroSummary:
      "Port-side handover for breakbulk, heavy-lift, or specialized sea cargo placed alongside the nominated vessel at origin.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Free Alongside Ship (FAS), the seller fulfills delivery when export-cleared goods are placed alongside the vessel (on the quay or barge) at the named port of shipment. From that point, the buyer bears all loading and ocean freight costs and risks.",
    riskTransfer: "When goods are placed alongside the vessel at the named port of shipment",
    bestFor:
      "Bulk, oversized, or project cargo where the buyer arranges specialized vessel loading, craneage, and ocean charter.",
    sellerHandles: [
      "Origin transport to the port of loading",
      "Export customs clearance and documentation",
      "Placing cargo alongside the nominated vessel",
    ],
    buyerHandles: [
      "Loading cargo onto the vessel and ocean freight",
      "Marine insurance and destination port discharge",
      "Import customs clearance and onward delivery",
    ],
    cargoMaxSupport:
      "CargoMax coordinates port-side staging, export customs, and stevedoring handoffs so cargo meets vessel loading windows without demurrage.",
  },
  {
    slug: "cfr",
    number: "08",
    code: "CFR",
    name: "Cost and Freight",
    title: "CFR — Cost and Freight",
    cardSummary:
      "Seller pays ocean freight to the destination port while risk transfers once loaded on board at origin; buyer arranges insurance.",
    heroSummary:
      "Simplified sea shipping where CargoMax arranges main ocean freight to your destination port, with buyer-managed marine insurance.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Cost and Freight (CFR), the seller clears the goods for export, loads them onto the vessel, and pays the ocean freight to bring the cargo to the named port of destination. Risk passes to the buyer as soon as the goods are loaded on board at origin.",
    riskTransfer: "Once cargo is loaded on board the vessel at the port of shipment",
    bestFor:
      "Exporters who want to bundle ocean freight into their sales price while allowing the buyer to use their own marine insurance policy.",
    sellerHandles: [
      "Origin haulage and export customs clearance",
      "Vessel loading and main ocean freight to destination port",
    ],
    buyerHandles: [
      "Marine cargo insurance during ocean transit",
      "Destination port unloading, customs clearance, and duties",
      "Inland delivery from the destination port",
    ],
    cargoMaxSupport:
      "CargoMax provides competitive LCL and FCL ocean rates to major global ports, ensuring smooth bill-of-lading issuance and destination agent support.",
  },
  {
    slug: "cif",
    number: "09",
    code: "CIF",
    name: "Cost, Insurance, and Freight",
    title: "CIF — Cost, Insurance, and Freight",
    cardSummary:
      "Seller arranges export clearance, ocean freight to the destination port, and marine cargo insurance under a single shipment plan.",
    heroSummary:
      "All-in port-to-port sea freight including export clearance, ocean carriage, and marine insurance coverage to the destination port.",
    image: PLACEHOLDER_IMAGE,
    overview:
      "Under Cost, Insurance, and Freight (CIF), the seller clears the goods for export, pays ocean freight to the named destination port, and procures marine cargo insurance on behalf of the buyer. Risk transfers to the buyer once loaded on board at origin.",
    riskTransfer: "Once cargo is loaded on board the vessel at the port of shipment",
    bestFor:
      "Importers and letter-of-credit (L/C) trade transactions that require insured ocean freight arranged cleanly up to the destination port.",
    sellerHandles: [
      "Origin transport and export customs clearance",
      "Ocean freight to the named destination port",
      "Marine cargo insurance coverage for the voyage",
    ],
    buyerHandles: [
      "Destination port discharge and terminal charges",
      "Import customs clearance, duties, and taxes",
      "Inland delivery from the destination port",
    ],
    cargoMaxSupport:
      "CargoMax bundles reliable ocean consolidation, compliant L/C documentation, and cargo insurance options to protect your shipment from origin port to destination port.",
  },
];

export const incotermsBySlug = Object.fromEntries(
  incotermsList.map((item) => [item.slug, item])
);
