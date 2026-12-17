import type { VehicleSpec } from "@/data/vehicles";

export interface VehicleSeoSection {
  number: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface VehicleSeoGuide {
  sections: VehicleSeoSection[];
  extendedFaqs: { q: string; a: string }[];
}

export function getVehicleSeoGuide(vehicle: VehicleSpec): VehicleSeoGuide {
  const { title, category, quickSpecs, detailedSpecs, price, features, variants } = vehicle;
  const isPickup = category === "Pickups";
  const isSuv = category === "SUVs";
  const isBus = category === "Buses";
  const isMover = vehicle.id === "movers" || title.toLowerCase().includes("quester");

  const priceSummary = price?.unitPrice
    ? `priced at ${price.unitPrice} complete`
    : price?.chassisPrice && price?.withBodyPrice
    ? `available from ${price.chassisPrice} (chassis only) and ${price.withBodyPrice} (with standard body)`
    : price?.chassisPrice
    ? `starting at ${price.chassisPrice} (cab & chassis)`
    : "available on current showroom proforma pricing";

  const roleParagraph = isPickup
    ? `In Kenya, the ${title} is built for demanding mixed-surface operations across agriculture, hardware supply, construction supervision, NGO field deployments, and everyday executive driving. ${vehicle.description}`
    : isSuv
    ? `Designed around a rugged ladder-frame chassis combined with executive 7-seat comfort, the ${title} stands out on Kenyan highways and upcountry safari routes alike. ${vehicle.description}`
    : isBus
    ? `Kenyan schools, SACCO operators, universities, and corporate staff fleets depend on the ${title} for predictable daily uptime, NTSA compliance, and exceptional resale value across urban and inter-county routes. ${vehicle.description}`
    : isMover
    ? `Built for heavy Northern Corridor logistics linking Mombasa Port (Kilindini), Nairobi, Eldoret, and Kampala, the ${title} delivers high gross combination torque and rapid turnaround on containerized and bulk semi-trailer freight. ${vehicle.description}`
    : `Engineered for high-uptime commercial logistics across Nairobi and all 47 Kenyan counties, the ${title} combines low cost per kilometer with proven spare-parts availability nationwide. ${vehicle.description}`;

  const engineParagraph = `At the heart of the ${title} is the ${detailedSpecs.engine.type} (${detailedSpecs.engine.displacement}) engine producing ${detailedSpecs.engine.maxPower} and ${detailedSpecs.engine.maxTorque}, paired with a ${quickSpecs.transmission} transmission.`;

  const drivetrainExtra = detailedSpecs.capacities.gvm && detailedSpecs.capacities.gvm !== "TBA"
    ? `With a gross vehicle rating of ${detailedSpecs.capacities.gvm} and a ${detailedSpecs.capacities.fuelTank || "high-capacity"} diesel tank, the chassis balances highway cruising efficiency with sustained climbing torque under load.`
    : `Suspension duties are handled by ${detailedSpecs.chassis.suspensionFront} at the front and ${detailedSpecs.chassis.suspensionRear} at the rear, giving reliable stability on tarmac, cabro, and unpaved Kenyan roads.`;

  const applicationBullets = isPickup
    ? [
        "Tea, coffee, dairy, horticulture & large-scale farm operations across Central, Rift Valley & Western Kenya",
        "Construction site supervision, civil engineering & remote telecom tower access",
        "NGO field logistics, county government utility fleets & security patrol",
        "Dual-purpose family & executive daily commuting in Nairobi, Mombasa, Nakuru & Kisumu",
      ]
    : isSuv
    ? [
        "Comfortable 7-passenger executive and family transport across city and upcountry highways",
        "High ground clearance and durable suspension tuned for Kenyan tarmac and game reserve tracks",
        "Long-range touring capability with diesel fuel economy and low maintenance overhead",
        "Corporate director, embassy, and diplomatic transport fleets",
      ]
    : isBus
    ? [
        "NTSA-compliant yellow school buses tailored to termly institutional loan schedules",
        "High-frequency urban SACCO PSV commuter corridors and inter-county express routes",
        "Corporate, hotel, university & faith-based group shuttle transport",
        "Compatible with accredited Kenyan fabricators (LSHS, Banbros, Mastermind)",
      ]
    : isMover
    ? [
        "40ft container haulage from Mombasa Port along the Mombasa–Nairobi–Kampala corridor",
        "Heavy cement, clinker, steel coil, fuel tanker & bulk flatbed semi-trailer operations",
        "Automated or heavy manual gearing calibrated for steep Rift Valley escarpment gradients",
        "Dedicated fleet telemetry and heavy-duty authorized Isuzu / UD after-sales workshops",
      ]
    : [
        "Custom steel box bodies, curtain-siders, and dropside decks for FMCG & hardware wholesale",
        "Cold-chain refrigerated insulation (-20°C / +4°C) for fresh produce, dairy & pharmaceuticals",
        "Hardox hydraulic tippers and calibrated 10,000L–18,000L water or fuel tankers",
        "Zero-mileage factory build backed by Isuzu East Africa authorized service centers countrywide",
      ];

  const topFeatures = features.slice(0, 4);

  const financingBullets = [
    `Current Showroom Benchmark: ${priceSummary}`,
    "Up to 90%–100% bank asset financing (0%–10% deposit) via Co-op Bank, Equity, KCB, NCBA, Stanbic & Family Bank",
    "Flexible repayment tenures from 12 to 60–72 months, including seasonal school or agricultural schedules",
    "Single turnkey proforma invoice covering cab-chassis, custom body fabrication, NTSA registration & insurance",
    "Backed by official Isuzu East Africa manufacturer warranty & genuine parts network across Kenya",
  ];

  const extendedFaqs = [
    {
      q: `What is the 2026 showroom price of the ${title} in Kenya?`,
      a: `The brand-new ${title} is ${priceSummary} at Edwin Kibirai Isuzu Sales (Enterprise Road, Nairobi). Call or WhatsApp 0768 351 483 for a stamped bank proforma invoice and available chassis colors.`,
    },
    {
      q: `What engine and transmission power the ${title}?`,
      a: `It is powered by the ${detailedSpecs.engine.type} (${detailedSpecs.engine.displacement}) delivering ${detailedSpecs.engine.maxPower} and ${detailedSpecs.engine.maxTorque}, matched with ${quickSpecs.transmission} gearing.`,
    },
    {
      q: `Can I finance the ${title} through a Kenyan bank or SACCO?`,
      a: `Yes. Through Co-operative Bank, Equity Bank, KCB, NCBA, Stanbic, Family Bank, and leading SACCOs, eligible individuals, SMEs, and institutions can access up to 95%–100% asset finance with 48–72 hour approval.`,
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
        eyebrow: "Kenya Market & Operational Overview",
        heading: `Why Kenyan Operators Choose the ${title}`,
        paragraphs: [
          roleParagraph,
          `Sourced directly through authorized dealership channels on Enterprise Road, Nairobi, every ${title} is delivered 100% brand-new with zero mileage, authentic Isuzu East Africa documentation, and ${topFeatures.length > 0 ? `key factory equipment including ${topFeatures.join(", ").toLowerCase()}` : "full Kenya specification readiness"}.`,
        ],
        bullets: variants && variants.length > 0
          ? variants.map((v) => `${v.model}: ${v.payload} payload · ${v.drive} · Chassis ${v.chassisPrice} / Complete ${v.withBodyPrice}`)
          : topFeatures,
      },
      {
        number: "02",
        eyebrow: "Engineering & Powertrain",
        heading: `${detailedSpecs.engine.displacement} Powertrain & Chassis Specs`,
        paragraphs: [engineParagraph, drivetrainExtra],
        bullets: [
          `Engine Model: ${detailedSpecs.engine.type}`,
          `Maximum Output: ${detailedSpecs.engine.maxPower} | ${detailedSpecs.engine.maxTorque}`,
          `Braking System: ${detailedSpecs.chassis.brakesFront} (Front) / ${detailedSpecs.chassis.brakesRear} (Rear)`,
          `Payload / Capacity: ${quickSpecs.payload || quickSpecs.power || detailedSpecs.capacities.seating || "Heavy Duty Rated"}`,
        ],
      },
      {
        number: "03",
        eyebrow: "Kenyan Applications & Body Options",
        heading: `Recommended Use Cases & Configurations`,
        paragraphs: [
          `Whether operating on busy Nairobi arterial routes, Mombasa Port corridors, or steep upcountry roads in Rift Valley and Mt. Kenya, the ${title} is configured for predictable fuel consumption and fast local servicing.`,
        ],
        bullets: applicationBullets,
      },
      {
        number: "04",
        eyebrow: "Pricing, Financing & Warranty",
        heading: `How to Buy or Finance the ${title} in Kenya`,
        paragraphs: [
          `Edwin Kibirai Isuzu Sales prepares official stamped proforma invoices accepted by every major Kenyan commercial bank on the same day. Commercial buyers can bundle the cab-chassis and accredited body fabrication into a single financed loan package.`,
        ],
        bullets: financingBullets,
      },
    ],
    extendedFaqs,
  };
}
