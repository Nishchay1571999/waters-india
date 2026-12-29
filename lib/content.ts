export type Photo = { src: string; w: number; h: number; alt: string; focus?: string };

const photo = (name: string, w: number, h: number, alt: string): Photo => ({
  src: `/work/${name}.jpg`, w, h, alt,
});

export const photos = {
  trio: photo("vessels-blue-trio", 719, 840, "Three blue filter vessels joined by blue and white pipe"),
  greenShade: photo("vessels-green-shade", 720, 684, "Two pale green filter vessels standing under trees"),
  red: photo("vessels-red", 1280, 960, "Red-oxide vessels with blue valve handles in low sunlight"),
  outdoor: photo("vessels-blue-outdoor", 719, 800, "Two blue filter vessels on a concrete base outdoors"),
  tall: photo("vessels-blue-tall", 719, 940, "A tall blue vessel seen close, with its pipework and valves"),
  greenNew: photo("vessels-green-new", 493, 570, "Two green filter vessels on a new concrete plinth"),
  pit: photo("pit-pipework", 864, 872, "Red vessels with white pipe running into a collection pit"),
  plant: photo("plant-green", 1080, 1066, "Green packaged treatment plant with a control panel, pumps and blowers"),
  pool: photo("pool", 1280, 535, "A swimming pool with clear blue water"),
  poolHills: photo("pool-hills", 534, 394, "A swimming pool in front of palm trees and hills"),
  softener: { ...photo("softener-single", 720, 1000, "A blue water softener with an orange valve and a cartridge filter"), focus: "50% 5%" },
  ro: photo("ro-skid", 1032, 581, "A steel reverse osmosis unit beside a blue filter vessel"),
  skyline: photo("valve-skyline", 1024, 550, "The valve of a rooftop softener with the city behind it"),
  cabin: photo("cabin-green", 720, 860, "A green plant cabin under a metal roof"),
  pair: photo("filters-pair", 1032, 734, "Two blue filters with orange valves against a wall"),
  truck: photo("tanks-truck", 1280, 660, "Two blue tanks loaded on a truck at dusk"),
  drinking: photo("drinking-water", 576, 560, "A steel drinking water cooler with two taps"),
};

export type Field = "blue" | "green" | "oxide";

export type Story = {
  slug: string;
  place: string;
  system: string;
  title: string;
  lead: string;
  whatTitle: string;
  what: string;
  project: string;
  points: [string, string][];
  field: Field;
  photo?: Photo;
  caption?: string;
};

export const stories: Story[] = [
  {
    slug: "stp-project", place: "Davangere", system: "Sewage treatment plant",
    title: "A sewage plant for Davangere Park",
    lead: "A sewage treatment plant for Davangere Park, built on MBBR technology to keep running costs low.",
    whatTitle: "What MBBR does",
    what: "MBBR stands for moving bed biofilm reactor. Small plastic carriers float in the tank and give bacteria more surface to grow on. The bacteria break down the pollutants, so the water leaves the tank cleaner.",
    project: "The park needed wastewater treatment that was affordable to build and to run. We chose MBBR because it is efficient, flexible and has low operating costs.",
    points: [
      ["Cost", "It fits the project's budget without cutting quality."],
      ["Quality", "The plant was built to meet the environmental standards that apply to it."],
      ["Delivery", "The system was designed for this site and delivered on time."],
      ["Footprint", "MBBR treats wastewater with a smaller environmental load."],
    ],
    field: "green", photo: photos.plant, caption: "A packaged treatment plant with its control panel, pumps and blowers",
  },
  {
    slug: "wtp-project", place: "Tumkur", system: "Water softener",
    title: "Soft water for a Tumkur school",
    lead: "A school in Tumkur had hard water. We fitted a softener that suits its budget and is easy to look after.",
    whatTitle: "What a softener does",
    what: "Hard water carries calcium and magnesium. A softener takes them out, which makes the water better for drinking, cooking and cleaning and protects pipes and appliances.",
    project: "The school asked for a low-cost answer to its hard water. We designed a softener for its needs that the staff can maintain easily.",
    points: [
      ["Cost", "Less money goes on repairs caused by hard water."],
      ["Water quality", "Students and staff get clean, soft water every day."],
      ["Upkeep", "The softener needs little maintenance."],
      ["Fewer chemicals", "Soft water needs less harsh cleaning product."],
    ],
    field: "blue", photo: photos.softener, caption: "A water softener with a cartridge filter",
  },
  {
    slug: "ro-project", place: "Bangalore", system: "Reverse osmosis",
    title: "Drinking water for a Bangalore home",
    lead: "A family in Bangalore wanted clean, good-tasting water every day. We installed a reverse osmosis purifier.",
    whatTitle: "What reverse osmosis does",
    what: "Reverse osmosis pushes water through a membrane that holds back heavy metals, chemicals and germs. What comes through is safe to drink and tastes better.",
    project: "The system was sized for the family's own needs, so clean water is available at all times.",
    points: [
      ["Cost", "The family buys less bottled water."],
      ["Water quality", "Impurities are removed before the water reaches the glass."],
      ["Upkeep", "Maintenance is simple and the system is dependable."],
      ["Health", "Cleaner water helps protect against waterborne disease."],
    ],
    field: "blue", photo: photos.ro, caption: "A reverse osmosis unit beside its filter vessel",
  },
  {
    slug: "sp-project", place: "Bangalore", system: "Solar power",
    title: "Solar for Disha International School",
    lead: "A Solarice solar installation at Disha International School in Gottigere, Bangalore.",
    whatTitle: "What Solarice does",
    what: "Solarice uses photovoltaic panels to turn sunlight into electricity. It is designed to give a high output at a low cost.",
    project: "The installation has reduced how much the school relies on conventional power, and its electricity costs with it.",
    points: [
      ["Clean energy", "The school has a smaller carbon footprint."],
      ["Cost", "The electricity bill is lower."],
      ["Reliability", "The system is designed to meet the school's needs steadily."],
      ["Teaching", "Students can see renewable energy working at their own school."],
    ],
    field: "oxide",
  },
  {
    slug: "fftr-project", place: "Bovannahalli", system: "FFTR water treatment",
    title: "An FFTR plant in Bovannahalli",
    lead: "A flocculation and filtration plant in Bovannahalli, Tumkur, built around the local water.",
    whatTitle: "What an FFTR system does",
    what: "FFTR stands for flocculation, filtration and total removal. Fine particles are gathered into larger clumps, and the clumps are then filtered out.",
    project: "We designed the plant for the water quality problems found in Bovannahalli, so that even fine impurities are taken out.",
    points: [
      ["Several stages", "The water passes through more than one layer of treatment."],
      ["Water quality", "The result suits drinking and many other uses."],
      ["Cost", "The plant is built for long use with little maintenance."],
      ["Reliability", "It keeps working when the incoming water changes."],
    ],
    field: "blue", photo: photos.outdoor, caption: "Filter vessels on their concrete base",
  },
  {
    slug: "rwh-project", place: "Karnataka", system: "Rainwater harvesting",
    title: "Rainwater, collected and used",
    lead: "Rainwater harvesting for buildings and landscapes, so less water has to come from the ground or the mains.",
    whatTitle: "What rainwater harvesting does",
    what: "Rain is collected and stored for later use. It can supply irrigation and landscaping, and drinking water too when it is properly treated.",
    project: "We build harvesting into buildings and landscapes to help communities depend less on groundwater and municipal supply.",
    points: [
      ["Conservation", "Less water is wasted."],
      ["Cost", "Water bills go down."],
      ["Environment", "There is less flooding and soil erosion, and groundwater is refilled."],
      ["Resilience", "There is a second source when water is short."],
    ],
    field: "green",
  },
  {
    slug: "dm-edi-project", place: "Bangalore", system: "DM (EDI) plant",
    title: "High-purity water in Bangalore",
    lead: "DM (EDI) plants for industries in and around Bangalore that need very pure water.",
    whatTitle: "What DM (EDI) does",
    what: "It combines deionisation with electrodeionisation to remove ions from water. No chemicals are needed to regenerate it, so it can run continuously.",
    project: "We have installed DM (EDI) systems in several industries. Each one is designed for the purity that its process needs.",
    points: [
      ["Purity", "The water has low conductivity and suits sensitive processes."],
      ["Cost", "There is no chemical regeneration to pay for."],
      ["Continuous", "The supply does not stop for regeneration."],
      ["Upkeep", "It is designed for long use with little maintenance."],
    ],
    field: "blue",
  },
  {
    slug: "psb-project", place: "Tumkur", system: "Pressure sand filter",
    title: "A sand filter in Tumkur",
    lead: "A pressure sand filter in Tumkur that clears suspended particles from the water at a low cost.",
    whatTitle: "What a pressure sand filter does",
    what: "Water is pushed through layers of sand. The sand holds back suspended particles and cloudiness, and clear water comes out below.",
    project: "The filter was designed for local needs and is simple to operate over the long term.",
    points: [
      ["Filtration", "Particles and impurities are removed."],
      ["Cost", "It is affordable to buy and to maintain."],
      ["Volume", "It is built to handle a lot of water."],
      ["Fewer chemicals", "Filtering through sand needs little chemical treatment."],
    ],
    field: "blue", photo: photos.pair, caption: "Two pressure filters with multiport valves",
  },
  {
    slug: "biogas-project", place: "Madikeri", system: "Biogas plant",
    title: "A biogas plant in Madikeri",
    lead: "A plant in Madikeri that turns local organic waste into gas that can be used as fuel.",
    whatTitle: "What a biogas plant does",
    what: "Bacteria digest organic waste in a sealed tank without air and give off biogas. The gas can be used for heating, electricity or vehicle fuel.",
    project: "The plant was designed to process organic waste from the area and turn it into energy.",
    points: [
      ["Energy", "The gas is a renewable fuel."],
      ["Waste", "Less organic waste goes to landfill."],
      ["Environment", "Greenhouse gas emissions are lower."],
      ["Community", "Local farms and businesses pay less to dispose of waste."],
    ],
    field: "green",
  },
  {
    slug: "etp-project", place: "Bangalore", system: "Effluent treatment plant",
    title: "Effluent plants across Bangalore",
    lead: "Effluent treatment for manufacturing, pharmaceutical and textile sites around Bangalore.",
    whatTitle: "What an effluent plant does",
    what: "It removes pollutants and chemicals from industrial wastewater, so that the water can be discharged safely or used again.",
    project: "Every plant is designed for the wastewater of its own site and for the regulations that apply to it.",
    points: [
      ["Pollutants", "A wide range of industrial pollutants can be treated."],
      ["Cost", "The plants are designed to keep running costs low."],
      ["Compliance", "Treatment is designed around environmental regulations."],
      ["Reuse", "Treated water can go back into use."],
    ],
    field: "oxide", photo: photos.pit, caption: "Vessels and pipework at a collection pit",
  },
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);

export type System = { name: string; short?: string; text: string; story?: string };

export const systems: { group: string; items: System[] }[] = [
  {
    group: "Clean water",
    items: [
      { name: "Water treatment", short: "WTP", text: "Clean, safe water from a raw supply, softeners included.", story: "wtp-project" },
      { name: "Reverse osmosis", short: "RO", text: "Purified drinking water for homes and workplaces.", story: "ro-project" },
      { name: "Demineralisation", short: "DM (EDI)", text: "Very pure water for industrial processes.", story: "dm-edi-project" },
      { name: "Pressure sand filter", short: "PSB", text: "Clears sand, silt and cloudiness from water.", story: "psb-project" },
      { name: "Flocculation and filtration", short: "FFTR", text: "Gathers fine particles together, then filters them out.", story: "fftr-project" },
    ],
  },
  {
    group: "Waste water",
    items: [
      { name: "Sewage treatment", short: "STP", text: "Treats sewage from parks, buildings and campuses.", story: "stp-project" },
      { name: "Effluent treatment", short: "ETP", text: "Treats industrial wastewater for discharge or reuse.", story: "etp-project" },
      { name: "Sludge processing", short: "SP", text: "Handles the solids that treatment leaves behind." },
    ],
  },
  {
    group: "Source and energy",
    items: [
      { name: "Rainwater harvesting", short: "RWH", text: "Collects and stores rain for later use.", story: "rwh-project" },
      { name: "Biogas", text: "Turns organic waste into usable gas.", story: "biogas-project" },
      { name: "Solar power", text: "Electricity from the roof for schools and institutions.", story: "sp-project" },
    ],
  },
];

export type Problem = {
  label: string; answer: string; text: string; message: string;
  field: Field; photo: Photo; story?: string;
};

export const problems: Problem[] = [
  { label: "White scale on taps", answer: "A water softener", field: "blue", photo: photos.softener, story: "wtp-project",
    text: "Scale means hard water. A softener takes out the calcium and magnesium before they reach your taps and pipes.",
    message: "Hello Waters India, I have hard water and scale on my taps. I would like to know about a water softener." },
  { label: "Muddy or cloudy water", answer: "A pressure sand filter", field: "blue", photo: photos.outdoor, story: "psb-project",
    text: "Layers of sand hold back silt and suspended particles, and clear water comes out below.",
    message: "Hello Waters India, my water is muddy or cloudy. I would like to know about a pressure sand filter." },
  { label: "Not safe to drink", answer: "A reverse osmosis plant", field: "blue", photo: photos.ro, story: "ro-project",
    text: "A membrane holds back heavy metals, chemicals and germs, so the water is safe to drink.",
    message: "Hello Waters India, I need safe drinking water. I would like to know about an RO plant." },
  { label: "Sewage to treat", answer: "A sewage treatment plant", field: "green", photo: photos.plant, story: "stp-project",
    text: "Bacteria break the sewage down inside the plant. We have built one with MBBR technology in Davangere.",
    message: "Hello Waters India, I need to treat sewage. I would like to know about an STP." },
  { label: "Factory wastewater", answer: "An effluent treatment plant", field: "oxide", photo: photos.pit, story: "etp-project",
    text: "Each plant is designed for what your process puts into the water, so it can be discharged safely or reused.",
    message: "Hello Waters India, my factory has wastewater to treat. I would like to know about an ETP." },
  { label: "A swimming pool", answer: "Pool filtration", field: "blue", photo: photos.pool,
    text: "Filters that keep the pool water moving and clear. Tell us the size of your pool to start.",
    message: "Hello Waters India, I have a swimming pool. I would like to know about filtration." },
];

export const places: { place: string; links: { text: string; story: string }[] }[] = [
  { place: "Bangalore", links: [
    { text: "Drinking water for a home", story: "ro-project" },
    { text: "Solar at Disha International School", story: "sp-project" },
    { text: "Effluent plants for industry", story: "etp-project" },
    { text: "High-purity water for industry", story: "dm-edi-project" } ] },
  { place: "Tumkur", links: [
    { text: "Water softener for a school", story: "wtp-project" },
    { text: "Pressure sand filter", story: "psb-project" } ] },
  { place: "Bovannahalli", links: [{ text: "Flocculation and filtration plant", story: "fftr-project" }] },
  { place: "Davangere", links: [{ text: "Sewage plant for a park", story: "stp-project" }] },
  { place: "Madikeri", links: [{ text: "Biogas plant", story: "biogas-project" }] },
];

/* Widths and heights are the trimmed files in public/clients. */
export const clients = [
  { name: "Bosch", file: "bosch", w: 500, h: 112 },
  { name: "Tata Consultancy Services", file: "tcs", w: 204, h: 63 },
  { name: "Britannia", file: "britannia", w: 496, h: 175 },
  { name: "Intel", file: "intel", w: 500, h: 195 },
  { name: "DLF", file: "dlf", w: 494, h: 174 },
  { name: "Tesco", file: "tesco", w: 500, h: 142 },
  { name: "Godrej Properties", file: "godrej", w: 203, h: 44 },
  { name: "Delhi Public School", file: "dps", w: 806, h: 1008 },
  { name: "Little Sisters of the Poor", file: "lsop", w: 439, h: 84 },
  { name: "Engage", file: "engage", w: 188, h: 88 },
];
