import { Lead } from "./types";

const BUSINESS_TEMPLATES: Record<string, { names: string[]; services: string[] }> = {
  dentist: {
    names: [
      "Bright Smile Dental", "Premier Dental Care", "Gentle Touch Dentistry", "CityView Dental Group",
      "Sunrise Family Dental", "Diamond Dental Studio", "Evergreen Dental Clinic", "Heritage Dental Associates",
      "Lakeside Dental Practice", "Metro Dental Health", "Pinnacle Dental Center", "Harmony Dental Wellness",
      "Summit Dental Solutions", "Crystal Clear Dentistry", "Urban Dental Hub",
    ],
    services: ["General Dentistry", "Cosmetic Dentistry", "Orthodontics", "Teeth Whitening", "Dental Implants", "Root Canal", "Pediatric Dentistry"],
  },
  restaurant: {
    names: [
      "The Golden Fork", "Savory Kitchen", "Harvest Table", "Blue Ember Grill",
      "Coastal Bites", "The Rustic Plate", "Firefly Bistro", "Garden Grove Eatery",
      "The Copper Pot", "Atlas Kitchen & Bar", "Willow Creek Cafe", "The Iron Skillet",
      "Sage & Thyme", "The Velvet Spoon", "Ember & Oak",
    ],
    services: ["Dine-in", "Takeout", "Catering", "Private Events", "Delivery", "Brunch Service", "Bar & Cocktails"],
  },
  lawyer: {
    names: [
      "Sterling Law Group", "Justice Partners LLP", "Apex Legal Advisors", "Cornerstone Law Firm",
      "Beacon Legal Services", "Ironclad Attorneys", "Northstar Legal", "Vanguard Law Associates",
      "Crestwood Legal Group", "Paramount Law Offices", "Sentinel Legal Counsel", "Ridgeway & Associates",
      "Fortis Legal Solutions", "Ashford Law Practice", "Pinnacle Advocacy Group",
    ],
    services: ["Corporate Law", "Family Law", "Criminal Defense", "Real Estate Law", "Personal Injury", "Immigration Law", "Estate Planning"],
  },
  plumber: {
    names: [
      "FlowRight Plumbing", "PipeMaster Pro", "AquaFix Solutions", "BlueLine Plumbing Co.",
      "ClearDrain Services", "TrueFlow Plumbing", "RapidPipe Repairs", "AllStar Plumbing",
      "WaterWorks Express", "ProDrain Plumbing", "PipeDream Solutions", "LeakStop Pros",
      "HydroTech Plumbing", "DrainRight Services", "FixFlow Plumbing",
    ],
    services: ["Emergency Plumbing", "Drain Cleaning", "Water Heater Install", "Pipe Repair", "Sewer Line Service", "Fixture Installation", "Leak Detection"],
  },
  default: {
    names: [
      "Apex Solutions", "Horizon Services", "Summit Professional Group", "Vanguard Enterprises",
      "Pinnacle Business Co.", "Metro Services Inc.", "CrestPoint Solutions", "BlueRidge Professional",
      "Keystone Services", "NorthStar Enterprises", "Prime Solutions Group", "Atlas Business Co.",
      "Meridian Services", "Catalyst Solutions", "Trident Professional",
    ],
    services: ["Consulting", "Management", "Customer Support", "Professional Services", "Advisory", "Training", "Implementation"],
  },
};

const STREET_NAMES = [
  "Main St", "Oak Ave", "Elm Blvd", "Park Dr", "Broadway", "Market St", "Washington Ave",
  "Lincoln Rd", "Madison Ave", "Jefferson Blvd", "Commerce Dr", "Industrial Pkwy",
  "Riverside Dr", "Highland Ave", "Maple St",
];

function detectCategory(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("dentist") || q.includes("dental")) return "dentist";
  if (q.includes("restaurant") || q.includes("food") || q.includes("cafe")) return "restaurant";
  if (q.includes("lawyer") || q.includes("attorney") || q.includes("law")) return "lawyer";
  if (q.includes("plumb")) return "plumber";
  return "default";
}

function generatePhone(): string {
  const area = Math.floor(200 + Math.random() * 800);
  const mid = Math.floor(200 + Math.random() * 800);
  const end = Math.floor(1000 + Math.random() * 9000);
  return `(${area}) ${mid}-${end}`;
}

function generateWebsite(name: string): string {
  return `https://www.${name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20)}.com`;
}

export function generateMockLeads(query: string, location: string, count: number): Lead[] {
  const category = detectCategory(query);
  const templates = BUSINESS_TEMPLATES[category] || BUSINESS_TEMPLATES.default;
  const leads: Lead[] = [];

  for (let i = 0; i < count; i++) {
    const nameIdx = i % templates.names.length;
    const streetNum = Math.floor(100 + Math.random() * 9900);
    const street = STREET_NAMES[Math.floor(Math.random() * STREET_NAMES.length)];
    const name = i < templates.names.length
      ? templates.names[nameIdx]
      : `${templates.names[nameIdx]} #${Math.floor(i / templates.names.length) + 1}`;

    leads.push({
      id: crypto.randomUUID(),
      businessName: name,
      address: `${streetNum} ${street}, ${location}`,
      phone: generatePhone(),
      website: generateWebsite(name),
      category,
      location,
    });
  }

  return leads;
}

export function getServicesForCategory(category: string): string[] {
  return (BUSINESS_TEMPLATES[category] || BUSINESS_TEMPLATES.default).services;
}
