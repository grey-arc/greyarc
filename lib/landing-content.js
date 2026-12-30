// Copy for the code-managed keyword landing pages. Claims are limited to
// what GreyArc already states publicly (client results on
// /success-stories, team background on /credentials, the GRACE framework,
// the 60-day diagnostic). Do not add figures here that aren't backed by an
// actual engagement.

const PROOF = {
  forecast: {
    result: "+25% forecast accuracy",
    label: "Formulation company — after standardising daily RM/SF/FG reporting across plant and warehouse",
  },
  stockouts: {
    result: "40% fewer stockouts",
    label: "Agrochemical distributor — forward S&OP with season-linked triggers and a supplier collaboration model",
  },
  fulfilment: {
    result: "+45% order fulfilment",
    label: "Seed company — SAP implementation configured for seed production cycles, with process re-engineering",
  },
  planning: {
    result: "30% faster planning cycles",
    label: "Standardised S&OP processes, SOP documentation and ERP-aligned dashboards",
  },
  exporter: {
    result: "Peak-season dispatch stabilised",
    label: "Leading agrochemical exporter — warehouse overloading eliminated by rebalancing toller contribution",
  },
  efficiency: {
    result: "15–25% efficiency gain",
    label: "Across supply chain and depot management — measured by inventory turns, forecast accuracy and working capital released",
  },
};

const STATS = [
  { value: "135+", label: "years of combined industry experience across our partners" },
  { value: "60 days", label: "from kickoff to first operational findings" },
  { value: "5 steps", label: "GRACE: Ground, Reveal, Analyse, Crystallise, Execute" },
];

export const LANDING_PAGES = {
  "agrochemical-supply-chain-consulting": {
    path: "/agrochemical-supply-chain-consulting",
    breadcrumb: "Agrochemical Supply Chain Consulting",
    serviceName: "Agrochemical supply chain consulting",
    metaTitle: "Agrochemical Supply Chain Consulting",
    seoTitle: "Agrochemical Supply Chain Consulting India | GreyArc",
    metaDescription:
      "Fix forecast gaps, depot stockouts and working-capital leaks. Senior ex-Bayer practitioners; first findings in 60 days. Talk to GreyArc.",
    eyebrow: "Agrochemical supply chain consultants",
    h1: "Agrochemical Supply Chain Consulting, Built Only for Crop Protection",
    lede:
      "GreyArc is a specialist agrochemical supply chain consulting firm. We help crop protection manufacturers, formulators and distributors plan to the crop calendar, release working capital trapped in the wrong stock, and get product to the distributor inside the spray window — led by practitioners who spent their careers inside the industry.",
    stats: STATS,
    sections: [
      {
        h2: "Why agrochemical supply chains need specialist consultants",
        body: [
          "Crop protection does not behave like FMCG or general chemicals. Demand compresses into narrow application windows driven by monsoon timing, pest and disease pressure and crop stage. Technical-grade inputs are volatile in price and availability. Much of the volume runs through tollers. Distribution reaches tens of thousands of dealers, and a forecast miss shows up as stock ageing against its label life or a missed season a customer won't forget.",
          "Generalist supply chain consultants spend the first months of an engagement learning this. Our founding team spent decades inside it — at Bayer CropScience, Aventis, Hoechst and leading Indian manufacturers — so an engagement starts on the real problem.",
        ],
      },
      {
        h2: "What our agrochemical supply chain consulting covers",
        bullets: [
          "Sales & Operations Planning (S&OP) designed around the crop calendar, not calendar quarters",
          "Demand forecasting and forecast accuracy improvement using field signals and distributor sell-through",
          "Inventory optimisation — safety stock for seasonal demand, SKU rationalisation, expiry exposure",
          "Warehouse and depot network design, FIFO/FEFO discipline and peak-season readiness",
          "Toller capacity planning and supply review across technical, formulation and packing",
          "Logistics and dispatch flow from plant to distributor during the season",
          "ERP/SAP process alignment so systems reflect how the business actually plans",
        ],
      },
      {
        h2: "How an engagement runs: the GRACE framework",
        body: [
          "Every engagement follows GRACE — Ground, Reveal, Analyse, Crystallise, Execute. We ground ourselves in your plants, tollers, warehouses and seasonal cycle; reveal the real bottleneck through a multi-layer diagnostic; quantify and prioritise by ROI; design a 90–180 day roadmap; and execute through lighthouse pilots governed by a Transformation Management Office. First operational findings typically arrive within 60 days of kickoff.",
        ],
      },
      {
        h2: "Who we work with",
        body: [
          "Agrochemical and crop protection manufacturers, formulators, exporters, distributors and seed companies — from ₹500 Cr mid-size players to multinational subsidiaries. We are headquartered in Thane, India and work with companies whose supply chains run through India, including importers and distributors in Southeast Asia, the Middle East and Europe.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/agrochemical-supply-chain", label: "Agrochemical supply chain guide", note: "How the chain works and where it breaks" },
      { href: "/services/logistics", label: "Logistics & distribution network", note: "Depot network design and CFA performance" },
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing", note: "Find and contract the right tollers" },
      { href: "/services/sales", label: "Sales & distributor performance", note: "Secondary sales and liquidation tracking" },
      { href: "/agrochemical-working-capital", label: "Agrochemical working capital", note: "Free the cash stuck in stock and credit" },
      { href: "/blogs/supply-chain-management-in-agrochemicals-and-seeds", label: "Supply chain management in agrochemicals and seeds", note: "From the blog" },
    ],
    proof: [PROOF.forecast, PROOF.stockouts, PROOF.exporter, PROOF.efficiency],
    faqs: [
      {
        q: "What does an agrochemical supply chain consultant do?",
        a: "An agrochemical supply chain consultant diagnoses and fixes how a crop protection business plans, sources, makes, stores and delivers product — typically S&OP, demand forecasting, inventory, toller and plant planning, warehousing and distribution — with processes designed around seasonal, weather-driven demand rather than steady FMCG-style demand.",
      },
      {
        q: "How is GreyArc different from regulatory agrochemical consultants?",
        a: "Most firms that call themselves agrochemical consultants focus on product registration and regulatory dossiers. GreyArc focuses on operations: planning, supply chain, inventory, warehousing, manufacturing and distribution. We work alongside your regulatory partners rather than replacing them.",
      },
      {
        q: "How long does an agrochemical supply chain audit take?",
        a: "A structured diagnostic delivers first operational findings and a summary report within about 60 days of kickoff. Implementation roadmaps usually run 90–180 days, delivered through pilots that prove value before scaling.",
      },
      {
        q: "Do you work outside India?",
        a: "Yes. We are based in Thane, India, and work with crop protection companies in Southeast Asia, the Middle East and Europe — particularly those manufacturing, tolling or sourcing in India.",
      },
    ],
  },

  "agrochemical-sop": {
    path: "/agrochemical-sop",
    breadcrumb: "Agrochemical S&OP & Planning",
    serviceName: "Agrochemical S&OP and planning consulting",
    metaTitle: "Agrochemical S&OP & Planning Consulting",
    seoTitle: "Agrochemical S&OP Consulting | Season-Ready Planning",
    metaDescription:
      "Sales & operations planning built for monsoon-driven demand. Monthly S&OP cycles, season triggers, 30% faster planning. GreyArc consultants.",
    eyebrow: "Agrochemical planning",
    h1: "Agrochemical S&OP: Planning Demand, Supply and Cash on the Crop Calendar",
    lede:
      "We design and run Sales & Operations Planning for agrochemical and crop protection companies — an S&OP cycle that moves with monsoon timing, pest pressure and cropping patterns, and gives sales, supply chain and finance one number to plan against.",
    stats: [
      { value: "30%", label: "faster planning and reporting cycles with standardised S&OP" },
      { value: "40%", label: "fewer stockouts after a forward, season-linked S&OP" },
      { value: "60 days", label: "from kickoff to first operational findings" },
    ],
    sections: [
      {
        h2: "Why generic S&OP breaks in agrochemicals",
        body: [
          "Textbook S&OP assumes demand that is roughly stable month to month. Agrochemical demand isn't: a late monsoon, a pest outbreak or a shift in cropping can move a season's plan by weeks with almost no warning, while technical-grade lead times and toller slots are locked in months earlier. A monthly cycle built for consumer goods reacts too late, and planning collapses back into firefighting between sales and supply chain.",
        ],
      },
      {
        h2: "What agrochemical S&OP looks like when it works",
        bullets: [
          "Demand review grounded in field signals — rainfall deviation, crop stage, distributor sell-through and historical seasonality, not trailing sales averages",
          "Supply review that accounts for toller capacity, technical availability and plant constraints alongside finished-goods stock",
          "Pre-season and in-season cadences: a longer-horizon Kharif/Rabi plan plus faster in-season reviews with season-linked triggers",
          "Reconciliation between sales ambition and what production, procurement and working capital can support — before it becomes a crisis",
          "An executive S&OP meeting that produces one operating forecast for the whole business",
          "KPIs that matter in the industry: forecast accuracy and bias by SKU-region, inventory age against label life, fill rate in the spray window",
        ],
      },
      {
        h2: "Agrochemical planning beyond S&OP",
        body: [
          "S&OP sits on top of the day-to-day planning layers, and we fix those too: production scheduling that flexes with weather and export timelines, procurement timing for volatile technicals, toller loading, and territory-level distribution planning so stock is positioned where the season will actually break.",
        ],
      },
      {
        h2: "How we implement it",
        body: [
          "We start with a diagnostic of your current planning process and data (the Ground and Reveal steps of our GRACE framework), design the S&OP calendar, roles, templates and dashboards, then run the first cycles alongside your team until they own it. The outcome is a planning process that survives the consultants leaving.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/agrochemical-planning", label: "Agrochemical planning", note: "Production, procurement and depot plans that feed S&OP" },
      { href: "/services/sop-demand-forecasting", label: "Crop protection demand planning", note: "Territory-level demand plans" },
      { href: "/services/training-workshops", label: "S&OP and planning workshops", note: "Train the team that runs the cycle" },
      { href: "/agrochemical-working-capital", label: "Agrochemical working capital", note: "Bring finance into the S&OP cycle" },
    ],
    proof: [PROOF.stockouts, PROOF.planning, PROOF.forecast],
    faqs: [
      {
        q: "What is S&OP in the agrochemical industry?",
        a: "Sales & Operations Planning in agrochemicals is a recurring cross-functional process that reconciles demand forecasts with supply capacity (plants, tollers, technical-grade inputs) and working capital, on a cycle aligned to the crop calendar, so the business commits to one operating plan for the season.",
      },
      {
        q: "How often should an agrochemical company run S&OP?",
        a: "Most benefit from a monthly executive cycle plus a longer pre-season plan for each major season, and faster weekly in-season reviews during peak application windows when demand signals move quickly.",
      },
      {
        q: "Do we need new software to implement S&OP?",
        a: "Usually not at first. We design the process, roles and templates to work with your existing ERP (often SAP) and reporting, and only recommend planning tools once the process is stable and the gaps are clear.",
      },
    ],
  },

  "agrochemical-forecast-accuracy": {
    path: "/agrochemical-forecast-accuracy",
    breadcrumb: "Forecast Accuracy Improvement",
    serviceName: "Agrochemical demand forecasting and forecast accuracy improvement",
    metaTitle: "Agrochemical Forecast Accuracy Improvement",
    seoTitle: "Agrochemical Forecast Accuracy Improvement (+25%) | GreyArc",
    metaDescription:
      "Raise forecast accuracy for crop protection SKUs across seasons and territories. Client result: +25% accuracy. Methods, KPIs and a 60-day plan.",
    eyebrow: "Demand forecasting",
    h1: "Agrochemical Forecast Accuracy Improvement",
    lede:
      "Forecast misses in crop protection are expensive: stock ageing against its label, credit tied up at distributors, or product missing in the spray window. We help agrochemical manufacturers and distributors measure, diagnose and improve forecast accuracy — one client improved it by 25%.",
    stats: [
      { value: "+25%", label: "forecast accuracy improvement at a formulation company" },
      { value: "40%", label: "fewer stockouts after forward S&OP at a distributor" },
      { value: "60 days", label: "from kickoff to first findings" },
    ],
    sections: [
      {
        h2: "Why agrochemical forecasts are hard to get right",
        bullets: [
          "Demand is weather- and pest-driven, concentrated into short application windows",
          "Secondary sales at distributors and retailers are poorly visible, so head office forecasts primary billing, not consumption",
          "Registrations and labels change product availability season to season",
          "Sales forecasts are often targets in disguise, creating systematic bias",
          "Plant, warehouse and sales systems report different numbers for the same stock",
        ],
      },
      {
        h2: "How we improve forecast accuracy",
        body: [
          "Accuracy improves when the basics are fixed before the models. We typically work in four steps:",
        ],
        bullets: [
          "Measure properly: forecast accuracy and bias by SKU, region and horizon, so the problem is visible and owned",
          "Fix the data: one version of stock and sales across plant, warehouse and ERP — standardising daily RM/SF/FG reporting was what delivered our client's 25% gain",
          "Add the right signals: crop stage, rainfall deviation, pest alerts and distributor sell-through alongside history",
          "Embed it in S&OP: consensus forecasting with clear accountability, reviewed in-season when signals move",
        ],
      },
      {
        h2: "What better forecasts are worth",
        body: [
          "Better forecast accuracy shows up directly in working capital released, fewer season-end write-offs, higher fill rates in the spray window and calmer planning between sales and supply chain. Across engagements, our clients have seen 15–25% operational efficiency improvements measured by inventory turns, forecast accuracy and working capital.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/sop-demand-forecasting", label: "Crop protection demand planning", note: "Territory-level forecasting" },
      { href: "/agrochemical-planning", label: "Agrochemical planning", note: "Turn better forecasts into better plans" },
      { href: "/services/sales", label: "Sales & distributor performance", note: "Secondary-sales visibility" },
      { href: "/pesticide-inventory-management", label: "Pesticide inventory management", note: "Stock norms built on the forecast" },
      { href: "/blogs/demand-management-supply-chain", label: "Demand management: where forecasting meets reality", note: "From the blog" },
    ],
    proof: [PROOF.forecast, PROOF.stockouts, PROOF.efficiency],
    faqs: [
      {
        q: "What is a good forecast accuracy for an agrochemical company?",
        a: "It depends on the level you measure at — accuracy is naturally higher at brand-national level than at SKU-depot level. Rather than a single benchmark, we set a baseline by SKU, region and horizon, track bias alongside accuracy, and target improvement where errors cost the most working capital or service.",
      },
      {
        q: "Can AI or machine learning fix agrochemical forecasting?",
        a: "Models help once data and process are sound. Most accuracy gains we see come first from clean, consistent stock and sales data, secondary-sales visibility and removing bias from sales inputs — then better models add further gains on top.",
      },
      {
        q: "How quickly can forecast accuracy improve?",
        a: "Measurement and data fixes can show results within the first season. Our diagnostic produces findings within about 60 days, and one client improved forecast accuracy by 25% after reporting standardisation.",
      },
    ],
  },

  "agrochemical-warehousing-consulting": {
    path: "/agrochemical-warehousing-consulting",
    breadcrumb: "Agrochemical Warehousing Consulting",
    serviceName: "Agrochemical warehousing and depot consulting",
    metaTitle: "Agrochemical Warehousing Solutions & Consulting",
    seoTitle: "Agrochemical Warehousing Consulting & Solutions | GreyArc",
    metaDescription:
      "Warehouse design, FEFO compliance and depot audits for pesticide and crop protection stock. Cut write-offs before peak season. Talk to us.",
    eyebrow: "Agrochemical warehousing solutions",
    h1: "Agrochemical Warehousing Solutions and Depot Consulting",
    lede:
      "We are not a 3PL — we are the consultants who make your warehouses and depots work. GreyArc designs agrochemical warehousing solutions for crop protection companies: right-sized depot networks, FIFO/FEFO discipline, safe handling of technicals and formulations, and warehouses ready before the season breaks.",
    stats: STATS,
    sections: [
      {
        h2: "Where agrochemical warehouse margin quietly disappears",
        body: [
          "Warehouse and depot problems in crop protection rarely show up as one dramatic failure. They show up as slow, silent losses: a drum damaged in handling, space mismanaged ahead of a season, stock ageing in the wrong depot while another location runs short, or a peak-season dispatch queue that misses the spray window.",
        ],
      },
      {
        h2: "Our agrochemical warehousing solutions",
        bullets: [
          "Depot network design — number and location of depots right-sized to regional demand and distributor density",
          "FIFO/FEFO compliance across multi-location networks to eliminate seasonal write-offs",
          "Storage norms for technical vs. formulated product, segregation and palletisation",
          "Drum and container handling practices that reduce damage, loss and safety risk",
          "Pre-season space and labour planning to prevent peak-season overflow",
          "Dispatch flow from warehouse release to distributor delivery",
          "New warehouse and factory erection or modernisation consulting — layout, capacity and process design",
        ],
      },
      {
        h2: "Warehousing connected to planning",
        body: [
          "Most warehouse overload is a planning problem showing up on the floor. For one agrochemical exporter, warehouse overloading was eliminated by rebalancing toller contribution upstream, and dispatch visibility stabilised before peak season. That's why our warehousing work links directly to S&OP, inventory and toller planning.",
        ],
      },
      {
        h2: "How a depot network and warehouse review works",
        body: [
          "Most warehousing engagements follow the same four steps, run over the first 60 days and timed to finish before the next season's stock build:",
        ],
        bullets: [
          "Map the network: every warehouse, depot and C&F, with its throughput, space, stock age and the distributors it serves",
          "Walk the floor: FIFO/FEFO adherence, segregation of technicals and formulations, drum handling, space use and dispatch flow, audited on site",
          "Find the silent losses: near-expiry and slow stock by location, damage and shrinkage, transfers between depots, peak-season overflow",
          "Redesign and pilot: depot count and locations, storage norms, pre-season space plans and SOPs, proven in a lighthouse depot before rollout",
        ],
      },
      {
        h2: "What good agrochemical warehousing looks like",
        bullets: [
          "Every depot dispatches by expiry, not by whichever pallet is nearest the door",
          "Technical-grade material, formulations and packing material are stored apart, with clear labelling and spill containment",
          "Space and labour for the peak are planned before the season, not found during it",
          "Stock sits where the season will break, so inter-depot transfers are the exception",
          "Head office sees the same stock, age and damage numbers the depot sees",
        ],
      },
      {
        h2: "Training the teams who run it",
        body: [
          "Discipline only lasts if the depot team owns it. We run focused 1–2 day warehouse operations workshops covering FIFO/FEFO, seasonal peak handling, storage and handling compliance, and the silent losses that only show up at stock audit.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/warehouse-depot-operations", label: "Depot management & FEFO compliance", note: "Audits and CFA governance" },
      { href: "/services/logistics", label: "Logistics & distribution network", note: "Depot network design" },
      { href: "/services/training-workshops", label: "Warehouse operations workshops", note: "Practical training for depot teams" },
      { href: "/agrochemical-planning", label: "Agrochemical planning", note: "Position stock where the season will break" },
      { href: "/agrochemical-supply-chain", label: "Agrochemical supply chain guide", note: "Where warehousing fits in the chain" },
      { href: "/agrochemical-depot-network-design", label: "Depot network design", note: "How many depots, where, and how big" },
    ],
    proof: [PROOF.exporter, PROOF.efficiency],
    faqs: [
      {
        q: "Do you provide agrochemical warehouse space or 3PL services?",
        a: "No. GreyArc is a consulting firm. We help you design, fix and run your own or your 3PL's agrochemical warehouses and depots better — network design, processes, compliance, handling and peak-season readiness — and can support new warehouse projects.",
      },
      {
        q: "What is FEFO and why does it matter for agrochemicals?",
        a: "FEFO (first expired, first out) dispatches the stock closest to expiry first. Agrochemical products have label and shelf-life limits, so FEFO discipline across every depot prevents stock ageing out of sellable condition and seasonal write-offs.",
      },
      {
        q: "How many depots does an agrochemical company need?",
        a: "It depends on where demand and distributors actually are, how concentrated the season is and the service level the business needs. Many networks have grown by habit, with depots that serve too few distributors or sit far from where the season breaks. A network review sizes depot count and location against regional demand and cost-to-serve.",
      },
      {
        q: "How long does an agrochemical warehouse audit take?",
        a: "A structured warehouse and depot diagnostic typically delivers first findings within about 60 days of kickoff, ideally finishing before the next season's stock build so fixes are in place for the peak.",
      },
      {
        q: "Can you help design a new agrochemical warehouse?",
        a: "Yes. We consult on new warehouse and factory erection and modernisation — capacity sizing against seasonal peaks, layout, storage segregation for technicals and formulations, material handling and operating processes.",
      },
    ],
  },

  "markets/southeast-asia": {
    path: "/markets/southeast-asia",
    breadcrumb: "Southeast Asia",
    serviceName: "Agrochemical supply chain consulting in Southeast Asia",
    areaServed: [
      { "@type": "Place", name: "Southeast Asia" },
      { "@type": "Country", name: "Indonesia" },
      { "@type": "Country", name: "Vietnam" },
      { "@type": "Country", name: "Thailand" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "Philippines" },
      { "@type": "Country", name: "Singapore" },
    ],
    metaTitle: "Agrochemical Consultants in Southeast Asia",
    seoTitle: "Agrochemical Consultants Southeast Asia | GreyArc",
    metaDescription:
      "Operations and market-entry consulting for agrochemical companies in Vietnam, Indonesia, Thailand and the Philippines. Talk to GreyArc.",
    eyebrow: "Markets — Southeast Asia",
    h1: "Agrochemical Supply Chain Consulting in Southeast Asia",
    lede:
      "Southeast Asia's crop protection companies plan against monsoons, multiple cropping cycles and long import supply lines. GreyArc brings crop-calendar S&OP, forecast accuracy and inventory discipline to manufacturers, formulators and distributors across Indonesia, Vietnam, Thailand, Malaysia, the Philippines and Singapore.",
    stats: STATS,
    sections: [
      {
        h2: "The planning problem in Southeast Asian crop protection",
        body: [
          "Demand across the region is shaped by monsoon timing and by rice, palm oil, fruit and vegetable cropping cycles that differ country by country. Many companies import technicals or finished formulations — frequently from India — so a forecast miss is compounded by long lead times and minimum order quantities. The result is familiar: excess stock of the wrong products and shortages of the right ones when the season breaks.",
        ],
      },
      {
        h2: "How we help",
        bullets: [
          "S&OP designed around each country's crop calendar, with one regional operating plan",
          "Forecast accuracy improvement using crop stage, rainfall and distributor sell-through",
          "Inventory and safety-stock policy that accounts for import lead times and MOQs",
          "Supplier and toller planning with Indian manufacturing partners",
          "Warehouse, depot and distribution operations improvement",
        ],
      },
      {
        h2: "Why an India-based specialist",
        body: [
          "India is one of the region's largest sources of technical-grade actives and formulations. Our team has spent decades inside Indian and multinational agrochemical operations, so we understand both sides of the supply line — how Indian plants and tollers plan, and what a Southeast Asian importer needs from them. We also help source toll manufacturing partners in India.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing in India" },
      { href: "/services/export-offshore-market-entry", label: "Export & offshore market entry" },
    ],
    proof: [PROOF.forecast, PROOF.stockouts, PROOF.planning],
    faqs: [
      {
        q: "Does GreyArc work with companies in Southeast Asia?",
        a: "Yes. We are headquartered in Thane, India and work with crop protection manufacturers, formulators and distributors in Southeast Asia, combining remote diagnostics with on-site working sessions.",
      },
      {
        q: "Do you handle pesticide registration in Southeast Asia?",
        a: "No — GreyArc focuses on operations: S&OP, forecasting, inventory, warehousing, manufacturing and sourcing. We work alongside your regulatory partners.",
      },
    ],
  },

  "markets/middle-east": {
    path: "/markets/middle-east",
    breadcrumb: "Middle East & GCC",
    serviceName: "Agrochemical supply chain consulting in the Middle East",
    areaServed: [
      { "@type": "Place", name: "Middle East" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "Bahrain" },
    ],
    metaTitle: "Agrochemical Consultants — Middle East & GCC",
    seoTitle: "Agrochemical Consultants Middle East & GCC | GreyArc",
    metaDescription:
      "Supply chain, warehousing and distribution consulting for agrochemical companies across the GCC and wider Middle East.",
    eyebrow: "Markets — Middle East & GCC",
    h1: "Agrochemical Supply Chain Consulting for the Middle East and GCC",
    lede:
      "Crop protection businesses in the UAE, Saudi Arabia and the wider GCC are import-led, often run regional re-export hubs, and plan against long supply lines. GreyArc helps importers, distributors and regional traders plan better, hold the right stock and run compliant, efficient warehouses.",
    stats: STATS,
    sections: [
      {
        h2: "What makes Middle East agrochemical supply chains different",
        body: [
          "Most crop protection product in the region is imported, and hubs such as the UAE serve markets across the Gulf, the wider Middle East and East Africa. That means planning is dominated by supplier lead times, shipping schedules and re-export demand from multiple markets, while hot-climate storage puts extra pressure on warehouse discipline and shelf life.",
        ],
      },
      {
        h2: "How we help",
        bullets: [
          "Demand planning and S&OP across multiple destination markets from a regional hub",
          "Inventory policy that balances long import lead times against working capital",
          "Supplier planning and collaboration with Indian manufacturers and tollers",
          "Warehouse operations: FEFO discipline, storage segregation and handling for agrochemical products",
          "Sourcing and qualifying toll manufacturing partners in India",
        ],
      },
      {
        h2: "Why an India-based specialist",
        body: [
          "India is a major supplier of agrochemicals to the Gulf. Our team has spent decades inside Indian and multinational crop protection companies, so we can fix the supply line from both ends — how Indian plants and tollers plan and ship, and what a GCC distributor needs to hold the right stock at the right time.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing in India" },
      { href: "/services/export-offshore-market-entry", label: "Export & offshore market entry" },
    ],
    proof: [PROOF.stockouts, PROOF.exporter, PROOF.efficiency],
    faqs: [
      {
        q: "Does GreyArc work with agrochemical companies in the UAE and Saudi Arabia?",
        a: "Yes. We work with importers, distributors and regional traders across the GCC, combining remote diagnostics with on-site sessions, and help them work more effectively with Indian suppliers.",
      },
      {
        q: "Can GreyArc help us find an Indian toll manufacturer?",
        a: "Yes. Toll manufacturing partner origination is one of our core services — identifying, assessing and structuring partnerships with Indian formulators and tollers.",
      },
    ],
  },

  "markets/europe": {
    path: "/markets/europe",
    breadcrumb: "Europe",
    serviceName: "Agrochemical supply chain consulting for European companies",
    areaServed: [{ "@type": "Place", name: "Europe" }],
    metaTitle: "Agrochemical Supply Chain Consulting — Europe",
    seoTitle: "Agrochemical Operations Consultants for Europe | GreyArc",
    metaDescription:
      "India sourcing, toll manufacturing and supply chain support for European crop protection companies buying from or building in India.",
    eyebrow: "Markets — Europe",
    h1: "Agrochemical Supply Chain Consulting for European Crop Protection Companies",
    lede:
      "European crop protection companies increasingly rely on India for actives, intermediates and toll-manufactured formulations. GreyArc helps them build a reliable Indian supply base — supplier and toller planning, forecast collaboration and inventory policy — and helps Indian manufacturers meet European expectations.",
    stats: STATS,
    sections: [
      {
        h2: "The European sourcing challenge",
        body: [
          "European buyers diversifying supply toward India face long lead times, seasonal demand at home that doesn't match supplier capacity cycles, and the need for suppliers who can plan reliably and document everything. When forecasts aren't shared and capacity isn't reserved, the result is expediting, missed seasons and excess safety stock.",
        ],
      },
      {
        h2: "How we help European companies",
        bullets: [
          "Identifying and assessing Indian manufacturers and toll partners",
          "Forecast sharing and collaborative planning with Indian suppliers",
          "Capacity reservation and supply review aligned to the European season",
          "Inventory and safety-stock policy for long, variable lead times",
          "Operational due diligence on supplier plants, warehouses and planning maturity",
        ],
      },
      {
        h2: "How we help Indian exporters to Europe",
        body: [
          "On the other side, we help Indian agrochemical exporters build the planning maturity, reporting discipline and operational reliability European customers expect — the same work that stabilised peak-season dispatch for one agrochemical exporter.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing in India" },
      { href: "/services/export-offshore-market-entry", label: "Export & offshore market entry" },
    ],
    proof: [PROOF.exporter, PROOF.forecast, PROOF.efficiency],
    faqs: [
      {
        q: "Does GreyArc work with European agrochemical companies?",
        a: "Yes — primarily European crop protection companies sourcing from or manufacturing in India, and Indian manufacturers supplying European customers.",
      },
      {
        q: "Do you provide EU regulatory or REACH services?",
        a: "No. GreyArc focuses on operations, supply chain and sourcing. We work alongside your regulatory advisers.",
      },
    ],
  },

  "agrochemical-planning": {
    path: "/agrochemical-planning",
    breadcrumb: "Agrochemical Planning",
    serviceName: "Agrochemical planning consulting",
    metaTitle: "Agrochemical Planning Consulting",
    seoTitle: "Agrochemical Planning: Season, Production & Procurement",
    metaDescription:
      "Agrochemical planning that follows the crop calendar: season plans, production and toller scheduling, technical procurement and depot stock positioning.",
    eyebrow: "Agrochemical planning",
    h1: "Agrochemical Planning: From Season Plan to Spray Window",
    lede:
      "Good agrochemical planning decides months in advance what to make, buy and position, then adjusts fast when the monsoon, pest pressure or cropping moves. GreyArc builds the planning layers that crop protection manufacturers and distributors run on, from the annual season plan to weekly production, procurement and depot decisions.",
    stats: [
      { value: "30%", label: "faster planning and reporting cycles with standardised processes" },
      { value: "40%", label: "fewer stockouts after season-linked planning at a distributor" },
      { value: "60 days", label: "from kickoff to first operational findings" },
    ],
    sections: [
      {
        h2: "Why planning is harder in agrochemicals",
        body: [
          "Most of a crop protection company's volume moves in a few weeks of each Kharif and Rabi season, but the decisions that make or break those weeks are taken months earlier: technical-grade purchases with long and volatile lead times, toller slots booked well ahead, packing material, and how much stock to push to which depot. When the season breaks early, late or somewhere unexpected, a plan built on last year's averages fails.",
          "Planning in this industry is therefore less about one forecast and more about a set of linked decisions, each with its own horizon, that have to be revisited as field signals arrive.",
        ],
      },
      {
        h2: "The planning layers we design and fix",
        bullets: [
          "Season planning: the Kharif/Rabi volume, mix and working-capital plan, agreed across sales, supply chain and finance",
          "Production planning and scheduling: plant and toller loading that flexes with weather and export timelines",
          "Procurement planning: timing and quantities for technical-grade actives, intermediates and packing material",
          "Distribution and depot planning: positioning stock where the season will break, at territory level",
          "Inventory planning: safety stock and reorder points for seasonal, weather-driven demand, and near-expiry control",
          "Monthly S&OP: the review where all these plans are reconciled into one operating plan",
        ],
      },
      {
        h2: "How planning connects to S&OP",
        body: [
          "S&OP is the monthly management process that reconciles demand, supply and cash. The planning layers above are what feed it and what carry out its decisions. Companies that run S&OP meetings without fixing the underlying production, procurement and depot plans get a good meeting and the same firefighting. We work on both levels, so the decisions taken in S&OP actually change what gets made, bought and shipped.",
        ],
      },
      {
        h2: "How an engagement runs",
        body: [
          "We start with a diagnostic of your current plans, data and decision rights (the Ground and Reveal steps of our GRACE framework), then design the planning calendar, horizons, templates and KPIs, and run the first cycles alongside your team until they own them. First findings typically land within 60 days of kickoff.",
        ],
      },
    ],
    proof: [PROOF.stockouts, PROOF.planning, PROOF.exporter],
    relatedLinks: [
      { href: "/agrochemical-sop", label: "Agrochemical S&OP consulting", note: "The monthly process that ties the plans together" },
      { href: "/services/sop-demand-forecasting", label: "Crop protection demand planning", note: "Territory-level demand plans and forecasting" },
      { href: "/agrochemical-forecast-accuracy", label: "Forecast accuracy improvement", note: "Measure, diagnose and reduce forecast error" },
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing", note: "Find and contract the right toller capacity" },
      { href: "/services/warehouse-depot-operations", label: "Depot management & FEFO compliance", note: "Run depots to the plan, without write-offs" },
      { href: "/services/logistics", label: "Logistics & distribution network", note: "Depot network design and dispatch planning" },
      { href: "/agrochemical-depot-network-design", label: "Depot network design", note: "Mother and feeder depots, C&F and 3PL" },
    ],
    faqs: [
      {
        q: "What does agrochemical planning include?",
        a: "Agrochemical planning covers the season plan (volume, mix and working capital for Kharif and Rabi), production and toller scheduling, procurement of technical-grade inputs and packing material, distribution and depot stock positioning, and inventory policy, all reconciled through a monthly S&OP process.",
      },
      {
        q: "How far ahead should an agrochemical company plan?",
        a: "Most need a 12–18 month horizon for capacity and technical procurement, a season horizon for volume and mix, and short weekly cycles during the season. The right horizons depend on your lead times for actives, toller commitments and how concentrated your demand is.",
      },
      {
        q: "Is agrochemical planning the same as S&OP?",
        a: "No. S&OP is the monthly cross-functional review where demand, supply and cash plans are reconciled into one operating plan. Planning includes the detailed production, procurement, inventory and distribution plans that feed S&OP and execute its decisions.",
      },
    ],
  },

  "agrochemical-supply-chain": {
    path: "/agrochemical-supply-chain",
    kind: "article",
    datePublished: "2026-10-08",
    breadcrumb: "Agrochemical Supply Chain Guide",
    serviceName: "Agrochemical supply chain",
    metaTitle: "Agrochemical Supply Chain: A Practical Guide",
    seoTitle: "Agrochemical Supply Chain: How It Works & How to Fix It",
    metaDescription:
      "How the agrochemical supply chain works, from technical-grade actives to the farmer, why it is so hard to run in India, and the levers that improve it.",
    eyebrow: "Guide",
    h1: "The Agrochemical Supply Chain: How It Works and How to Improve It",
    lede:
      "The agrochemical supply chain moves crop protection products from technical-grade synthesis through formulation, packing and a multi-tier distribution network to the farmer, usually inside a few weeks of each season. This guide explains each stage, why the chain is so hard to run well, especially in India, and the practical levers that improve service, cost and working capital.",
    sections: [
      {
        h2: "The stages of the agrochemical supply chain",
        bullets: [
          "Technical-grade active ingredients: synthesised in-house or bought in, often from India or China, with volatile prices and lead times",
          "Formulation: converting technicals into usable products (EC, SC, WP, WDG and others), in own plants or at toll manufacturers",
          "Packing: filling into bottles, pouches and drums by pack size, often the last-minute bottleneck before a season",
          "Warehousing: central and regional warehouses feeding a wider depot or C&F network",
          "Distribution: from depots to distributors, dealers and retailers — Indian companies may serve tens of thousands of channel partners",
          "Farmer application: demand concentrated into short spray windows set by crop stage, weather and pest pressure",
        ],
      },
      {
        h2: "Why the agrochemical supply chain is so hard to run",
        body: [
          "Three forces make crop protection unusually difficult. First, seasonality: much of the annual volume moves in a few weeks of each Kharif and Rabi season, and the timing shifts with the monsoon and pest outbreaks. Second, long and volatile upstream lead times: technical-grade inputs and toller slots have to be committed months before demand is visible. Third, a long, opaque channel: head office usually sees primary billing to distributors, not what is actually being sold to farmers.",
          "The result is a familiar pattern: too much of the wrong product and not enough of the right one when the season breaks, stock ageing against its label life, credit tied up at distributors, and planning that collapses into firefighting between sales and supply chain.",
        ],
      },
      {
        h2: "The agrochemical supply chain in India",
        body: [
          "India adds its own complexity: state-wise registrations and compliance, large multi-level distribution networks, monsoon-driven variability that differs region by region, and a large share of volume made through toll manufacturing. India is also a major exporter of technicals and formulations, so many Indian manufacturers run a domestic seasonal business and an export business with different rhythms through the same plants and warehouses.",
        ],
      },
      {
        h2: "Levers that improve agrochemical supply chain performance",
        bullets: [
          "Crop-calendar S&OP: one operating plan for demand, supply and cash, reviewed monthly and faster in season",
          "Forecast accuracy: measuring error and bias by SKU and region, adding field signals and secondary-sales visibility",
          "Planning upstream earlier: technical procurement and toller capacity committed against a season plan, not last year's numbers",
          "Inventory policy for seasonal demand: safety stock, SKU rationalisation and near-expiry control",
          "Depot discipline: FIFO/FEFO compliance, storage norms and pre-season space planning",
          "Network design: the right number and location of depots for where demand actually is",
          "Clean data: one version of stock and sales across plant, warehouse and ERP",
        ],
      },
      {
        h2: "What good looks like",
        body: [
          "In GreyArc engagements, these levers have delivered measurable results: a 25% improvement in forecast accuracy at a formulation company after standardising reporting, 40% fewer stockouts at a distributor after introducing a forward, season-linked S&OP, and peak-season dispatch stabilised at an agrochemical exporter by rebalancing toller contribution. The common thread is fixing the process and data before buying new systems.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/agrochemical-supply-chain-consulting", label: "Agrochemical supply chain consulting", note: "How GreyArc diagnoses and fixes these problems" },
      { href: "/blogs/supply-chain-management-in-agrochemicals-and-seeds", label: "Supply chain management in agrochemicals and seeds", note: "Lessons from decades inside the industry" },
      { href: "/blogs/when-to-hire-a-supply-chain-consultant", label: "When to hire a supply chain consultant", note: "And when you don't need one" },
      { href: "/agrochemical-planning", label: "Agrochemical planning", note: "Season, production, procurement and depot planning" },
      { href: "/services/logistics", label: "Agrochemical logistics & distribution", note: "Depot network and dispatch" },
      { href: "/services/sales", label: "Agrochemical sales & distributor performance", note: "Secondary sales and liquidation" },
      { href: "/services/training-workshops", label: "Agrochemical training workshops", note: "Warehouse, S&OP, plant and sales teams" },
      { href: "/blogs/seed-supply-chain", label: "Seed supply chain", note: "From the blog" },
    ],
    faqs: [
      {
        q: "What is the agrochemical supply chain?",
        a: "The agrochemical supply chain is the network that turns technical-grade active ingredients into formulated, packed crop protection products and moves them through warehouses, depots, distributors and dealers to farmers, timed to short seasonal application windows.",
      },
      {
        q: "What are the biggest challenges in the agrochemical supply chain?",
        a: "The biggest challenges are extreme seasonality, long and volatile lead times for technical-grade inputs and toller capacity, poor visibility of secondary sales at distributors and retailers, product shelf-life and label limits, and multi-tier distribution networks that are expensive to stock and serve.",
      },
      {
        q: "How can an agrochemical company improve its supply chain?",
        a: "Start with a crop-calendar S&OP process and better forecast accuracy, commit upstream procurement and toller capacity against a season plan, set inventory policy for seasonal demand, enforce FIFO/FEFO in depots, and fix data so plant, warehouse and ERP report one version of stock and sales.",
      },
    ],
  },

  "agrochemical-consultants": {
    path: "/agrochemical-consultants",
    breadcrumb: "Agrochemical Consultants",
    serviceName: "Agrochemical operations consulting",
    metaTitle: "Agrochemical Consultants",
    seoTitle: "Agrochemical Consultants in India | Operations & Supply Chain",
    metaDescription:
      "Agrochemical consultants for crop protection operations: supply chain, S&OP, warehousing, manufacturing and export. 135+ years of industry experience.",
    eyebrow: "Agrochemical consultants",
    h1: "Agrochemical Consultants for Crop Protection Operations",
    lede:
      "GreyArc is a team of agrochemical consultants who spent their careers inside crop protection companies, at Bayer CropScience, Aventis, Hoechst, Cipla and leading Indian manufacturers. We help agrochemical manufacturers, formulators and distributors fix the operations behind the business: planning, supply chain, warehousing, manufacturing and export.",
    stats: STATS,
    sections: [
      {
        h2: "What agrochemical consultants do",
        body: [
          "Agrochemical consultants help crop protection companies with problems that need specialist industry knowledge. The field splits into three broad kinds of firm, and it pays to know which one you need:",
        ],
        bullets: [
          "Regulatory consultants: product registration, dossiers, data packages and compliance with bodies such as India's CIB&RC",
          "Market and strategy consultants: market research, portfolio strategy, pricing and M&A support",
          "Operations consultants: how the business plans, sources, makes, stores and delivers product, which is where GreyArc works",
        ],
      },
      {
        h2: "Why choose specialist agrochemical consultants",
        body: [
          "Crop protection does not run like FMCG or general chemicals. Demand compresses into short spray windows driven by monsoon timing and pest pressure, technical-grade inputs and toller slots are committed months ahead, products carry label and shelf-life limits, and distribution runs through long dealer networks. Generalist consultants spend the first months of an engagement learning this. Our team has lived it, so work starts on the real problem from week one.",
        ],
      },
      {
        h2: "What GreyArc's agrochemical consultants work on",
        bullets: [
          "Supply chain consulting: end-to-end diagnosis from technicals and tollers to distributors",
          "S&OP and planning: one operating plan, on the crop calendar",
          "Forecast accuracy: measuring and reducing forecast error and bias",
          "Warehousing and depots: network design, FIFO/FEFO compliance, peak-season readiness",
          "Inventory optimisation: seasonal safety stock, SKU rationalisation, near-expiry control",
          "Manufacturing excellence: plant and toller capacity, yield and reliability",
          "Export enablement and toll manufacturing partner sourcing",
          "Training workshops for warehouse, planning, plant and sales teams",
        ],
      },
      {
        h2: "The team",
        body: [
          "GreyArc's founding team brings more than 135 years of combined industry experience across supply chain, manufacturing, marketing and operations. It includes an APAC supply chain leader with 40+ years across pharma and agrochemicals, a plant operations specialist focused on output and throughput, and a commercial leader with deep experience in dealer networks and seasonal demand. Education spans IIM Kozhikode, NIT Jamshedpur and agricultural science.",
        ],
      },
      {
        h2: "How we work: audit first, then fix",
        body: [
          "Every engagement follows our GRACE framework: Ground, Reveal, Analyse, Crystallise, Execute. We understand the real problem before recommending a solution, deliver first findings within about 60 days, and stay engaged through pilots until the result shows up in the numbers. We work with companies in India and with crop protection businesses in Southeast Asia, the Middle East and Europe whose supply chains run through India.",
        ],
      },
    ],
    proof: [PROOF.forecast, PROOF.stockouts, PROOF.fulfilment, PROOF.exporter],
    relatedLinks: [
      { href: "/about", label: "About the GreyArc team", note: "Founders and their backgrounds" },
      { href: "/success-stories", label: "Client success stories", note: "Quantified results from engagements" },
      { href: "/agrochemical-supply-chain-consulting", label: "Agrochemical supply chain consulting" },
      { href: "/agrochemical-warehousing-consulting", label: "Agrochemical warehousing consulting" },
      { href: "/services/manufacturing", label: "Agrochemical manufacturing consulting" },
      { href: "/services/toll-manufacturing-origination", label: "Toll manufacturing partner sourcing" },
      { href: "/blogs/when-to-hire-a-supply-chain-consultant", label: "When to hire a supply chain consultant", note: "From the blog" },
    ],
    faqs: [
      {
        q: "What do agrochemical consultants do?",
        a: "Agrochemical consultants help crop protection companies with specialist problems. Regulatory consultants handle product registration and compliance; market consultants handle research and strategy; operations consultants such as GreyArc fix planning, supply chain, warehousing, manufacturing and distribution.",
      },
      {
        q: "Does GreyArc handle pesticide registration?",
        a: "No. GreyArc focuses on operations: S&OP, forecasting, inventory, warehousing, manufacturing, export and toll manufacturing. We work alongside your regulatory consultants rather than replacing them.",
      },
      {
        q: "Who are GreyArc's clients?",
        a: "Agrochemical and crop protection manufacturers, formulators, exporters, distributors and seed companies, from mid-size Indian companies to multinational subsidiaries. Published results include a 25% forecast accuracy improvement, 40% fewer stockouts and 45% better order fulfilment.",
      },
      {
        q: "Where are GreyArc's agrochemical consultants based?",
        a: "GreyArc is headquartered in Thane, Maharashtra, India, and works with companies across India, Southeast Asia, the Middle East and Europe, combining remote diagnostics with on-site work.",
      },
    ],
  },
  // ── Dec 2026 ranking push: three long-tail pages ───────────────────────
  "pesticide-inventory-management": {
    path: "/pesticide-inventory-management",
    breadcrumb: "Pesticide Inventory Management",
    serviceName: "Pesticide and agrochemical inventory management consulting",
    metaTitle: "Pesticide Inventory Management",
    seoTitle: "Pesticide Inventory Management for Agrochemical Companies",
    metaDescription:
      "Cut aged and near-expiry pesticide stock across depots. Inventory norms by SKU and depot, FEFO and end-of-season plans. Senior crop protection team.",
    eyebrow: "Inventory management",
    h1: "Pesticide Inventory Management: Right Stock, Right Depot, Before the Season",
    lede:
      "Most crop protection companies don't have too much stock. They have the wrong stock, in the wrong depot, at the wrong time. GreyArc sets inventory norms by SKU and depot, keeps every depot dispatching by expiry, and plans what happens to leftover stock before it runs out of label life.",
    stats: STATS,
    sections: [
      {
        h2: "Why pesticide inventory is harder than it looks",
        body: [
          "Demand arrives in short spray windows set by the monsoon, crop stage and pest pressure. Production, technicals and toller slots are committed months before that demand is visible. Every product carries a shelf life, and after a weak season stock comes back from the channel.",
          "So company-level stock days can look healthy while one depot runs dry in the peak and another sits on last season's product. The average hides the problem. The money is lost in the detail.",
        ],
      },
      {
        h2: "Where the cash gets stuck",
        bullets: [
          "Stock built for a season that broke late, weak or in a different district",
          "Slow movers that nobody owns, kept because they might sell next season",
          "Near-expiry stock found at the annual audit instead of the month it started ageing",
          "Transfers between depots every season to fix where stock was first placed",
          "Distributor returns that arrive after the season, when the product is hardest to sell",
          "Safety stock set as one flat number of days for every SKU in every depot",
        ],
      },
      {
        h2: "What we put in place",
        bullets: [
          "Inventory norms by SKU, depot and month that follow the season curve, not a flat days-of-cover rule",
          "ABC/XYZ segmentation, so attention goes to the products that carry the money and the risk",
          "FEFO dispatch and a monthly stock-age report for every depot",
          "Pre-season build plans that tie production and procurement to the forecast actually used",
          "An end-of-season plan for every slow SKU: hold, move, rework or clear, with an owner and a date",
          "One stock number that sales, supply chain and finance all work from",
        ],
      },
      {
        h2: "The numbers we track",
        bullets: [
          "Inventory days by company, depot and SKU",
          "Stock older than 180 days and near-expiry stock as a share of the total",
          "Fill rate inside the spray window",
          "Forecast bias by SKU and region",
          "Freight spent moving stock between depots",
        ],
      },
      {
        h2: "How the work runs",
        body: [
          "We start with a stock health check: every SKU in every depot, by age, cover and next season's need. Within weeks that shows how much cash is tied up and where. Then we set the norms, fix the reporting and run the first season with your team, so the discipline holds after we leave.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/inventory", label: "Inventory optimisation", note: "Norms, near-expiry control and liquidation planning" },
      { href: "/services/stock-clearance", label: "Stock clearance", note: "Recover cash from aged and slow stock" },
      { href: "/agrochemical-warehousing-consulting", label: "Agrochemical warehousing consulting", note: "FEFO discipline on the depot floor" },
      { href: "/agrochemical-forecast-accuracy", label: "Forecast accuracy improvement", note: "Fix the forecast the stock is built on" },
      { href: "/agrochemical-working-capital", label: "Agrochemical working capital", note: "Stock is one part of the cash cycle" },
      { href: "/blogs/demand-management-supply-chain", label: "Demand management: where forecasting meets reality", note: "From the blog" },
    ],
    faqs: [
      {
        q: "What is pesticide inventory management?",
        a: "It is planning and controlling stock of crop protection products across plants, warehouses and depots, so the right product is available in the spray window with as little cash tied up, and as little stock ageing, as possible. It covers inventory norms, FEFO dispatch, stock-age reporting, pre-season builds and end-of-season plans.",
      },
      {
        q: "How much inventory should an agrochemical company hold?",
        a: "There is no single right number. Cover should vary by SKU, depot and month: high just before the season, low after it. A flat days-of-cover rule across all SKUs usually leaves too much of the slow products and too little of the fast ones.",
      },
      {
        q: "How do you reduce near-expiry pesticide stock?",
        a: "Find it early and act early. That means a monthly stock-age report by depot, FEFO dispatch, a named owner for slow stock, and an end-of-season plan to move, rework or sell product while it still has label life.",
      },
      {
        q: "Do we need new software for this?",
        a: "Not to start. Most of the gain comes from norms, reporting and ownership that work inside your current ERP. We recommend tools only once the process is stable and the gaps are clear.",
      },
    ],
  },

  "agrochemical-working-capital": {
    path: "/agrochemical-working-capital",
    breadcrumb: "Agrochemical Working Capital",
    serviceName: "Agrochemical working capital consulting",
    metaTitle: "Agrochemical Working Capital Consulting",
    seoTitle: "Agrochemical Working Capital Consulting | GreyArc",
    metaDescription:
      "Release cash stuck in stock and distributor credit. Working capital fixes for crop protection companies across inventory, receivables and payables.",
    eyebrow: "Working capital",
    h1: "Agrochemical Working Capital: Free the Cash Stuck Between Plant and Farmer",
    lede:
      "In crop protection, profit and cash part ways every season. Sales books the revenue while the cash sits in depots, in distributor credit and in technicals bought too early. GreyArc finds where your working capital is stuck and frees it, without cutting service in the spray window.",
    stats: STATS,
    sections: [
      {
        h2: "Why agrochemical working capital runs so high",
        body: [
          "Stock is built months ahead of a season nobody can see yet. Distributors get long credit, and more of it when the season is weak. Technicals are bought early to beat a price move. Product comes back after the season, followed by credit notes.",
          "Each decision makes sense on its own. Together they lock a large share of annual sales into the balance sheet, and the cash cycle gets longer every year the business grows.",
        ],
      },
      {
        h2: "Where we look",
        bullets: [
          "Inventory: pre-season builds, slow movers, aged and near-expiry stock, stock sitting in the wrong depot",
          "Receivables: credit days by distributor and region, overdues, credit extended to push volume at season end",
          "Returns and claims: product coming back after the season and the credit notes that follow it",
          "Procurement: technical and packaging buys timed to price instead of to the plan",
          "Payables: supplier terms that don't match the season's cash curve",
        ],
      },
      {
        h2: "What changes",
        bullets: [
          "A cash-to-cash view of the business, by company, region and season",
          "Inventory norms that follow the season curve instead of a flat days rule",
          "Credit limits and terms tied to each distributor's sell-through and payment record",
          "Season-end targets measured on collections, not only on billing",
          "A monthly working capital review inside S&OP, with finance at the same table as sales and supply chain",
        ],
      },
      {
        h2: "How the work runs",
        body: [
          "We start with a working capital diagnostic: how much cash is tied up in each part of the chain, why it is there, and what releasing it is worth. That becomes a short list of moves ranked by cash and effort. Then we run the first season with your team and track the result in your own numbers: inventory days, receivable days and the cash conversion cycle.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/pesticide-inventory-management", label: "Pesticide inventory management", note: "Norms, FEFO and end-of-season plans" },
      { href: "/services/sales", label: "Sales and distributor performance", note: "Credit, collections and sell-through" },
      { href: "/services/stock-clearance", label: "Stock clearance", note: "Turn aged stock back into cash" },
      { href: "/services/procurement", label: "Procurement of technicals and packaging", note: "Buy to the plan, not to the price" },
      { href: "/agrochemical-sop", label: "Agrochemical S&OP", note: "One plan for demand, supply and cash" },
      { href: "/services/investor-readiness", label: "Investor readiness", note: "Working capital is the first thing investors test" },
    ],
    faqs: [
      {
        q: "Why is working capital so high in the agrochemical industry?",
        a: "Seasonal stock builds, long distributor credit, early technical purchases and post-season returns. Demand is concentrated in short spray windows, so companies carry stock and credit for months to sell in weeks.",
      },
      {
        q: "What is a good cash conversion cycle for an agrochemical company?",
        a: "It depends on the business model and the channel, but the trend matters more than the number. If the cycle gets longer as sales grow, the balance sheet is funding the growth. We benchmark against your own history and against companies with a similar size and channel.",
      },
      {
        q: "Can we reduce working capital without losing sales?",
        a: "Yes, if the cuts are targeted. Most of the excess sits in slow SKUs, the wrong depots and overdue accounts, not in the fast movers that win the season. We protect fill rate in the spray window and take the cash out of the rest.",
      },
      {
        q: "How soon do results show?",
        a: "A diagnostic sizes the opportunity within about 60 days. Most of the cash comes back over the next one or two seasons, as the norms, credit rules and end-of-season plan take hold.",
      },
    ],
  },

  "agrochemical-depot-network-design": {
    path: "/agrochemical-depot-network-design",
    breadcrumb: "Depot Network Design",
    serviceName: "Agrochemical depot network design",
    metaTitle: "Depot Network Design for Agrochemical Companies",
    seoTitle: "Depot Network Design for Agrochemical Companies | GreyArc",
    metaDescription:
      "How many depots, where, and fed how. Network design for crop protection companies: mother and feeder depots, C&F agents, cost-to-serve and service.",
    eyebrow: "Network design",
    h1: "Depot Network Design for Agrochemical and Crop Protection Companies",
    lede:
      "Most agrochemical depot networks were never designed. They grew one state and one distributor at a time. GreyArc redesigns the network around where the season actually breaks: how many depots, where, how big, and how stock flows between them.",
    stats: STATS,
    sections: [
      {
        h2: "Signs your depot network has outgrown itself",
        bullets: [
          "Depots that serve too few distributors to justify their rent and staff",
          "Stock moved between depots every season to fix where it was first placed",
          "Dispatch queues in the peak while another depot sits half full",
          "Freight per tonne rising faster than sales",
          "Head office can't see stock, age and dispatch by depot on the same day",
        ],
      },
      {
        h2: "What we design",
        bullets: [
          "Number, location and size of depots, set against demand by district and distributor density",
          "Mother and feeder structure: what is held centrally and what is held close to the market",
          "Own warehouse, C&F agent or 3PL, decided location by location",
          "Replenishment rules: when stock moves, in what quantity and on which days",
          "Storage capacity sized for the seasonal peak, not the annual average",
          "Cost-to-serve by region, so every depot has to earn its place",
        ],
      },
      {
        h2: "How we build the answer",
        body: [
          "We map every depot, its throughput, its stock and the distributors it serves, and plot demand at district level for each season. Then we model the options: fewer and larger depots, a central mother depot feeding the market, or a mix. Each option is compared on freight, rent, handling, stock held and delivery time.",
          "The recommendation comes with a phased rollout plan, so service does not drop while the network changes.",
        ],
      },
      {
        h2: "Network design connected to planning",
        body: [
          "A new network fails if planning stays the same. Stock norms, replenishment rules and the S&OP cycle have to change with it. That is why our network work links directly to inventory, warehousing and S&OP.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/services/logistics", label: "Logistics and distribution network", note: "Freight, CFA performance and dispatch" },
      { href: "/services/warehouse-depot-operations", label: "Depot operations and FEFO", note: "Audits and C&F governance" },
      { href: "/agrochemical-warehousing-consulting", label: "Agrochemical warehousing consulting", note: "Warehouse layout, storage and peak readiness" },
      { href: "/pesticide-inventory-management", label: "Pesticide inventory management", note: "Norms by SKU and depot" },
      { href: "/agrochemical-planning", label: "Agrochemical planning", note: "Position stock where the season will break" },
      { href: "/blogs/supply-chain-management-in-agrochemicals-and-seeds", label: "Supply chain management in agrochemicals and seeds", note: "From the blog" },
    ],
    faqs: [
      {
        q: "What is depot network design?",
        a: "It is deciding how many depots a business needs, where they sit, how big they are and how stock flows between plants, central warehouses and local depots, balancing service level against freight, storage and inventory cost.",
      },
      {
        q: "What is a mother depot?",
        a: "A central warehouse that holds stock for a region and feeds smaller depots close to the market. It lets a business hold less stock in total while keeping local depots supplied through the season.",
      },
      {
        q: "Should we use our own depots, C&F agents or a 3PL?",
        a: "Often a mix. The answer depends on volume, seasonality, storage compliance and how much control you need in each location. We compare the options on cost and service for each part of the network.",
      },
      {
        q: "How long does a depot network study take?",
        a: "Usually 6 to 10 weeks for the analysis and recommendation, timed so the changes can be made between seasons.",
      },
    ],
  },
};

export function landingMetadata(key) {
  const p = LANDING_PAGES[key];
  const url = `https://www.greyarc.co${p.path}`;
  return {
    // seoTitle is the complete, length-checked <title>; fall back to the
    // old "metaTitle | GreyArc" pattern for pages without one.
    title: { absolute: p.seoTitle ?? `${p.metaTitle} | GreyArc` },
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "GreyArc",
      title: p.metaTitle,
      description: p.metaDescription,
      url,
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDescription },
  };
}
