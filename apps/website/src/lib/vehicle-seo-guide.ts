import type { VehicleSpec } from "@/data/vehicles";

export interface VehicleSeoSection {
  number: string;
  eyebrow: string;
  heading: string;
  summary: string;
  points: Array<{ label?: string; text: string }>;
}

export interface VehicleSeoGuide {
  sections: VehicleSeoSection[];
  extendedFaqs: { q: string; a: string }[];
}

function isRealValue(val?: string): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  return Boolean(trimmed && trimmed.toUpperCase() !== "TBA" && trimmed !== "N/A" && trimmed !== "—");
}

export function getVehicleSeoGuide(vehicle: VehicleSpec): VehicleSeoGuide {
  const { title, category, quickSpecs, detailedSpecs, price, features, variants } = vehicle;
  const isPickup = category === "Pickups";
  const isSuv = category === "SUVs";
  const isBus = category === "Buses";
  const isMover = vehicle.id === "movers" || title.toLowerCase().includes("quester");

  const priceSummary = price?.unitPrice
    ? `${price.unitPrice} complete`
    : price?.chassisPrice && price?.withBodyPrice
    ? `${price.chassisPrice} (chassis) · ${price.withBodyPrice} (with body)`
    : price?.chassisPrice
    ? `${price.chassisPrice} (cab & chassis)`
    : "on request via stamped proforma";

  const capacityValue = isBus || isSuv
    ? (isRealValue(detailedSpecs.capacities.seating) ? detailedSpecs.capacities.seating : null)
    : (isRealValue(quickSpecs.payload) ? quickSpecs.payload : null);

  const gvmValue = isRealValue(detailedSpecs.capacities.gvm) ? detailedSpecs.capacities.gvm : null;
  const tankValue = isRealValue(detailedSpecs.capacities.fuelTank) ? detailedSpecs.capacities.fuelTank : null;

  const overviewSummary = isPickup
    ? `${vehicle.description} Built for agriculture, construction supervision, NGO field operations, and reliable everyday use across Kenya.`
    : isSuv
    ? `${vehicle.description} Combines ladder-frame 4x4 durability with quiet 7-passenger comfort for city highways and upcountry safaris.`
    : isBus
    ? `${vehicle.description} Engineered for Kenyan schools, SACCO operators, universities, and corporate staff fleets requiring NTSA readiness and high resale value.`
    : isMover
    ? `${vehicle.description} Built for Mombasa Port to Nairobi and regional Northern Corridor heavy haulage.`
    : `${vehicle.description} Built for Kenyan logistics fleets needing reliable uptime and accessible genuine spare parts across all 47 counties.`;

  const overviewPoints: Array<{ label?: string; text: string }> =
    variants && variants.length > 0
      ? variants.slice(0, 4).map((v) => ({
          label: v.model,
          text: `${v.payload} · ${v.drive} · Chassis ${v.chassisPrice}`,
        }))
      : features.slice(0, 4).map((feat) => ({ text: feat }));

  const enginePoints: Array<{ label?: string; text: string }> = [
    { label: "Engine", text: `${detailedSpecs.engine.type} (${detailedSpecs.engine.displacement})` },
    { label: "Output", text: `${detailedSpecs.engine.maxPower} · ${detailedSpecs.engine.maxTorque}` },
    { label: "Brakes", text: detailedSpecs.chassis.brakes },
  ];

  if (capacityValue) {
    enginePoints.push({
      label: isBus || isSuv ? "Seating" : "Payload",
      text: capacityValue,
    });
  } else if (gvmValue) {
    enginePoints.push({ label: "GVM Rating", text: gvmValue });
  } else if (tankValue) {
    enginePoints.push({ label: "Fuel Tank", text: tankValue });
  }

  const useCaseSummary = `Configured for predictable fuel economy and straightforward servicing across Nairobi corridors, regional highways, and rough upcountry roads.`;

  const useCasePoints: Array<{ label?: string; text: string }> = isPickup
    ? [
        { label: "Agriculture", text: "Tea, coffee, dairy, and farm produce haulage across Central, Rift Valley & Western Kenya" },
        { label: "Field Ops", text: "Civil engineering supervision, NGO missions & county utility fleets" },
        { label: "Dual Use", text: "Everyday executive & family driving in Nairobi, Mombasa, Nakuru & Kisumu" },
      ]
    : isSuv
    ? [
        { label: "Family & Executive", text: "Spacious 3-row 7-seat interior for urban commuting and corporate transport" },
        { label: "Safari Ready", text: "High ground clearance and durable suspension tuned for tarmac and murram roads" },
        { label: "Long Range", text: "Diesel efficiency paired with factory warranty and countrywide service support" },
      ]
    : isBus
    ? [
        { label: "School Transport", text: "NTSA-compliant yellow builds eligible for termly school loan schedules" },
        { label: "SACCO & Shuttles", text: "Urban commuter routes, inter-county services, corporate & church transport" },
        { label: "Body Partners", text: "Ready for accredited Kenyan fabricators (LSHS, Banbros, Mastermind)" },
      ]
    : isMover
    ? [
        { label: "Long Haul", text: "40ft container and bulk semi-trailer freight along the Mombasa–Nairobi–Kampala corridor" },
        { label: "Heavy Cargo", text: "Cement, clinker, steel, fuel tanker, and heavy flatbed haulage" },
        { label: "Support", text: "Backed by authorized Isuzu / UD heavy workshop support nationwide" },
      ]
    : [
        { label: "Custom Bodies", text: "Dropside cargo, aluminum box bodies, curtainsiders & refrigerated units (-20°C)" },
        { label: "Heavy Builds", text: "Hydraulic steel tippers and calibrated water or fuel tankers" },
        { label: "Warranty", text: "Zero-mileage factory build with official Isuzu East Africa parts & service backing" },
      ];

  const financeSummary = `Same-day stamped proforma invoices accepted by major Kenyan commercial banks, covering both chassis and accredited body fabrication in one package.`;

  const financePoints: Array<{ label?: string; text: string }> = [
    { label: "Showroom Price", text: priceSummary },
    { label: "Bank Partners", text: "Up to 90%–100% financing via Co-op Bank, Equity, KCB, NCBA, Stanbic & Family Bank" },
    { label: "Repayment", text: "Flexible 12 to 60–72 month schedules tailored to commercial or seasonal cash flow" },
    { label: "Coverage", text: "Includes NTSA registration assistance and official 3-year / 100,000 km warranty" },
  ];

  const extendedFaqs = [
    {
      q: `What is the 2026 showroom price of the ${title} in Kenya?`,
      a: `The brand-new ${title} is priced at ${priceSummary} through Edwin Kibirai Isuzu Sales (Enterprise Road, Nairobi). Call or WhatsApp 0768 351 483 for a stamped bank proforma invoice and current stock availability.`,
    },
    {
      q: `What engine and transmission power the ${title}?`,
      a: `It runs the ${detailedSpecs.engine.type} (${detailedSpecs.engine.displacement}) engine producing ${detailedSpecs.engine.maxPower} and ${detailedSpecs.engine.maxTorque}, paired with a ${quickSpecs.transmission} transmission.`,
    },
    {
      q: `Can I finance the ${title} through a Kenyan bank or SACCO?`,
      a: `Yes. Co-operative Bank, Equity Bank, KCB, NCBA, Stanbic, Family Bank, and leading SACCOs finance up to 90%–100% with typical approval in 48 to 72 hours.`,
    },
    {
      q: `Do you deliver the ${title} outside Nairobi?`,
      a: `Yes. From our Enterprise Road showroom in Nairobi, we complete NTSA registration and arrange insured delivery to Mombasa, Nakuru, Kisumu, Eldoret, Thika, Nyeri, Meru, Kisii, Machakos, and all 47 counties.`,
    },
  ];

  return {
    sections: [
      {
        number: "01",
        eyebrow: "Market Overview",
        heading: `Why Operators Choose the ${title}`,
        summary: overviewSummary,
        points: overviewPoints,
      },
      {
        number: "02",
        eyebrow: "Powertrain & Chassis",
        heading: `${detailedSpecs.engine.displacement} Engineering Specs`,
        summary: `Paired with a ${quickSpecs.transmission} gearbox${gvmValue ? ` and ${gvmValue} GVM rating` : ""}${tankValue ? ` plus a ${tankValue} fuel tank` : ""}, balanced for Kenyan loads and gradients.`,
        points: enginePoints,
      },
      {
        number: "03",
        eyebrow: "Applications & Builds",
        heading: "Recommended Kenyan Use Cases",
        summary: useCaseSummary,
        points: useCasePoints,
      },
      {
        number: "04",
        eyebrow: "Pricing & Financing",
        heading: `Buying & Financing in Kenya`,
        summary: financeSummary,
        points: financePoints,
      },
    ],
    extendedFaqs,
  };
}
