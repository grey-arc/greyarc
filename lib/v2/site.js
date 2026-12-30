/* GreyArc site content and page templates.
   Ported from the "GreyArc Website Demo v2" design (Dec 2026). Each page
   function returns an HTML string; toPaths() turns the demo's #hash links
   into real routes so every page has its own crawlable URL. */
/* eslint-disable */

/* ---- Photos: free stock images under the Unsplash License ---- */
const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
const PH = {
  field:    {src:U("photo-1519082572439-7ed19908e47e"), alt:"Aerial view of green paddy fields", by:"Joel Vodell"},
  farmer:   {src:U("photo-1530507629858-e4977d30e9e0"), alt:"Woman harvesting rice in a paddy field in Kerala", by:"Nandhu Kumar"},
  tractor:  {src:U("photo-1715360378677-d6375ac03dbf"), alt:"Tractor spraying a crop field", by:"Taylor Siebert"},
  warehouse:{src:U("photo-1741655262435-4890ab9918fa"), alt:"Warehouse racks filled with pallets of goods", by:"Vida Huang"},
  forklift: {src:U("photo-1645736315000-6f788915923b"), alt:"Forklift moving through a warehouse aisle", by:"Bernd Dittrich"},
  plant:    {src:U("photo-1670689334024-ad61dd564fe2"), alt:"Process plant with pipework", by:"mos design"},
  team:     {src:U("photo-1758873268998-2f77c2d38862"), alt:"Team working through a plan at a whiteboard", by:"Vitaly Gariev"},
  truck:    {src:U("photo-1681004478577-cb7f8421f78c"), alt:"Goods truck on a rural road in India", by:"Gowtham AGM"},
  lab:      {src:U("photo-1614935151651-0bea6508db6b"), alt:"Scientist pipetting samples in a lab", by:"Julia Koblitz"}
};
const SVC_IMG = {liquidation:"truck", sop:"tractor", network:"warehouse", manufacturing:"plant", procurement:"lab", systems:"forklift", gtm:"truck", readiness:"field", people:"team"};
const CASE_IMG = {twin:"farmer", "depot-network":"warehouse", "sop-uplift":"tractor", "plant-cost":"plant", "ipo-ready":"team", "channel-dso":"truck"};
const ART_IMG = {accuracy:"team", warehouses:"forklift", kharif:"farmer"};

/* ---- Partner photos: paste an image URL (or data: URI) for each partner when ready ---- */
const PARTNER_PHOTOS = {
  RA:"https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1JBZMKKA9kmsiuRZrBCp3PbKal7ygjt4LxMYW",
  RS:"https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1YxbrqQngniLJU3CM4Y9Aap80FXkj1f7dRr5O",
  CD:"https://2zrenqf95m.ufs.sh/f/gXqnohw5c9U1TfnulNkPgBAUitlFxuEfQ6jTMRqrNL8XKhcd",
  RR:"/images/team/roshan-r.jpg", AC:"/images/team/arnab-chowdhury.jpg"
};

function photo(key, cls="", label=""){
  const p = PH[key]; if(!p) return "";
  return `<figure class="ph ${cls}"><img src="${p.src}" alt="${p.alt}" loading="lazy" onload="this.parentNode.classList.add('loaded')" onerror="this.remove()">${label?`<figcaption class="ph-label">${label}</figcaption>`:""}</figure>`;
}

const PILLARS = [
  {id:"strategic", name:"Strategic Excellence", desc:"One plan for Sales, plants and Finance. Credit and schemes that pay back."},
  {id:"operational", name:"Operational Excellence", desc:"Stock, depots, plants, suppliers and ERP. Where the cash gets stuck."},
  {id:"people", name:"People Excellence", desc:"Clear owners and trained people, so the fixes hold after we leave."}
];

const SERVICES = [
{
  id:"sop", plain:"One monthly plan everyone signs", pillar:"strategic", name:"S&OP and Demand Planning",
  tagline:"One plan. Signed by Sales, plants and Finance. Every month.",
  problem:[
    "Sales forecasts to hit its target. Production plans to keep lines busy. Finance plans to the budget. Nobody reconciles the three until the season shows the gap.",
    "Measured per product, per depot, per month, forecast accuracy in most crop protection companies sits between 35 and 55 percent. You pay twice: stock-outs where it rained, old stock where it didn't. The monsoon gets blamed. The real cause is that no one meeting agrees demand, supply and money each month."
  ],
  signs:["Each team measures forecast accuracy differently, or not at all","The production plan changes weekly on phone calls from Sales","Zone-level supply is agreed without a formal sign-off","Month-end goes on explaining variances instead of acting on them","Kharif and Rabi pre-season builds are set by gut feel"],
  method:[
    ["Baseline accuracy properly","We rebuild forecast accuracy at SKU × depot × month, with lag and bias, from your ERP data. The number is almost always lower than the one in the management report."],
    ["Design the monthly S&OP cycle","Demand review, supply review, pre-S&OP and the executive meeting, on a calendar built around Kharif and Rabi rather than the financial year."],
    ["Build the planning tool","A statistical baseline, adjusted with sales input, crop area and rainfall. Built on your ERP data, owned by your planners."],
    ["Stand up the control tower","A short list of KPIs, one owner each, and exception triggers that tell people what to act on this week."],
    ["Run the first cycles together","We sit in your first three S&OP cycles, then step back."]
  ],
  deliverables:["S&OP process design and RACI","Planning tool and forecast model","KPI dictionary and control tower dashboard","Meeting calendar, agendas and templates","Trained demand and supply planners"],
  outcomes:[["+15–25 pts","forecast accuracy within two to three seasons"],["1","consensus plan signed monthly by Sales, Supply and Finance"],["10–20%","lower safety stock at the same service level"]],
  duration:"Design in 10–12 weeks, stabilised over two seasons", lead:"Ramakrishnan A.R.", cases:["sop-uplift"]
},
{
  id:"network", plain:"Stock, depots and delivery", pillar:"operational", name:"Inventory, Warehousing and Distribution Network",
  tagline:"Find the cash sitting in your depots. Stop it piling up again.",
  problem:[
    "Depot networks grow one state at a time. Ten years on there are 30 depots, each stocking almost everything, most reporting to Sales.",
    "When nobody owns stock health, product that missed its season stays on the floor. It gets moved on a phone call, re-labelled, discounted or written off at year-end. The loss is spread across depots and years, so nobody fixes it."
  ],
  signs:["More than 15% of stock is older than 180 days","Depots report to regional sales heads","The same SKU is short in one state and ageing in the next","Stock transfers happen on phone calls, outside the system","The system shows stock the shelf doesn't have"],
  method:[
    ["Age every rupee of stock","By depot, SKU, batch and expiry, so you know exactly what is at risk and where."],
    ["Liquidate what's already aged","Re-allocation to districts with demand, targeted channel schemes, re-work where the chemistry allows, and clean write-off decisions for the rest."],
    ["Redesign the network","Mother and feeder depots, the right depot count, and service levels set by district and crop, backed by a business case."],
    ["Fix warehouse governance","Reporting lines, SOPs, cycle counts and FEFO discipline, so aged stock doesn't build up again."],
    ["Improve the key depots","Layout, racking and throughput at the depots that carry the peak season."]
  ],
  deliverables:["Aged-inventory liquidation plan with owners","Target network design and business case","Warehouse SOP pack","Depot scorecard","Reporting-line and role changes"],
  outcomes:[["20–40%","less aged stock within 12 months"],["15–30%","fewer depots, or lower cost per depot"],["₹ Cr","working capital release, sized before we start"]],
  duration:"Diagnostic in 6–8 weeks, network design in 10–14 weeks", lead:"Ramakrishnan A.R., with warehousing partners", cases:["depot-network"]
},
{
  id:"liquidation", plain:"Clearing stock before it expires", pillar:"operational", name:"Stock Clearance and Liquidation", isNew:true,
  tagline:"Move the stock that missed its season before it becomes a write-off.",
  problem:[
    "After a weak or late monsoon, product sits in the wrong district. Expiry gets closer. Nobody owns the decision.",
    "By the time it reaches a review, the only choices left are a deep discount or a write-off. Find it early, give one person the job of moving it, and most of that loss goes away."
  ],
  signs:["Nobody can say, without checking, how much stock is older than six months","Returns sit in a corner waiting for a decision","The same product is short in one state and piling up in another","Write-offs only come up at year-end","Re-labelling and re-work happen informally"],
  method:[
    ["Find every batch at risk","Every batch listed by depot, product and expiry date, with its value, in the first two weeks."],
    ["Decide batch by batch","Move it to a district that needs it, run a targeted scheme, re-work it where the chemistry allows, or write it off cleanly."],
    ["Give each decision an owner","One name and one date against every batch, reviewed weekly until the stock is gone."],
    ["Stop it building up again","Simple rules for dispatching the oldest batches first, a monthly age check and a depot scorecard."]
  ],
  deliverables:["List of stock at risk with values","Batch-by-batch clearance plan","Weekly clearance tracker","Rules to stop a repeat"],
  outcomes:[["30–50%","of at-risk stock cleared within one sprint"],["Weekly","visibility of old stock, not yearly"],["₹ Cr","written off less at year-end"]],
  duration:"A focused sprint of 30–45 days", lead:"Roshan R. and Chaitanya Dhareshwar", cases:["depot-network"]
},
{
  id:"manufacturing", plain:"Plant cost and capacity", pillar:"operational", name:"Manufacturing and Cost Excellence",
  tagline:"Lower cost per litre. More output from the lines you already have.",
  problem:[
    "Formulation plants run short seasonal campaigns across hundreds of SKUs. Changeovers and cleaning eat capacity. Yields drift. Cost per unit is set in the budget, not on the shop floor.",
    "At peak, the answer is overtime or a toll manufacturer booked late at a premium. The plant is short of capacity for four months and half idle for eight."
  ],
  signs:["Capacity feels short only in peak season","Changeover and cleaning take longer than production on some lines","Yield losses aren't tracked by batch","Toll manufacturers are chosen at the last minute","Nobody knows conversion cost per SKU"],
  method:[
    ["Cost-to-make baseline","Conversion cost per SKU and line, from actual batch records."],
    ["OEE and changeover study","Where time goes on each line, and SMED to cut changeover and cleaning time."],
    ["Campaign planning","Production campaigns sequenced from the S&OP plan, not from the loudest sales call."],
    ["Make-vs-toll framework","Clear rules for what to make and what to toll, with qualified partners booked a season ahead."],
    ["Utilities and consumables","Energy, solvents and packaging losses reviewed line by line."]
  ],
  deliverables:["SKU-level cost-to-make model","OEE dashboard","Changeover standard work","Campaign scheduling rules","Make-vs-toll policy and partner shortlist"],
  outcomes:[["8–15%","lower conversion cost"],["10–20%","more effective capacity from existing lines"],["1 season","ahead on toll decisions"]],
  duration:"8–16 weeks per site", lead:"Rajesh B. Shah", cases:["plant-cost"]
},
{
  id:"procurement", plain:"Buying raw materials and packaging on time", pillar:"operational", name:"Procurement and Supply Assurance",
  tagline:"Technicals and packaging on time, from more than one source.",
  problem:[
    "Most Indian formulators rely on a few technical suppliers, many overseas, and packaging vendors who are all busy in the same months. One late shipment can cost a season's launch.",
    "Buying is decided on price per kilo. Landed cost, supply risk and timing against the season plan are left out."
  ],
  signs:["Critical technicals come from a single supplier","Suppliers are chosen on price, not landed cost and risk","Packaging runs short every Kharif","The procurement plan isn't linked to S&OP"],
  method:[
    ["Map spend and risk","Spend by category and supplier, scored for concentration, lead time and price volatility."],
    ["Category strategies","Separate plays for technicals, intermediates, solvents and packaging."],
    ["Second sources","Qualified alternates, including domestic manufacturers, for every critical input."],
    ["Season-linked buying calendar","Purchase timing driven by the S&OP plan and known market cycles."],
    ["Vendor scorecards and terms","Quality, delivery and price tracked, and contracts that reflect them."]
  ],
  deliverables:["Spend cube and risk map","Category strategies","Approved alternate supplier list","Procurement calendar","Vendor scorecard"],
  outcomes:[["3–7%","landed-cost savings"],["100%","of critical inputs with a second source"],["Fewer","stock-outs caused by supply delays"]],
  duration:"8–12 weeks", lead:"Ramakrishnan A.R. and Rajesh B. Shah", cases:[]
},
{
  id:"systems", plain:"Getting your ERP to do the planning", pillar:"operational", name:"ERP and Planning Systems",
  tagline:"Make your ERP do the planning you already paid for.",
  problem:[
    "Most agrochem companies use SAP or Dynamics for invoices and accounts. Planning happens in Excel. MRP is off, master data is stale, and system stock doesn't match the shelf.",
    "Every question becomes a new spreadsheet, and every spreadsheet a new version of the truth. We don't sell software. Our only job is to make the system you own work."
  ],
  signs:["MRP isn't running, or nobody trusts it","Planning happens in Excel outside the ERP","Lead times, lot sizes and BOMs are out of date","System stock differs from physical counts"],
  method:[
    ["Process audit","How the business actually runs compared with how the ERP is configured."],
    ["Master-data clean-up","Standards and owners for materials, lead times, lot sizes and BOMs."],
    ["Enable planning in stages","MRP and planning parameters switched on product family by product family."],
    ["Reporting layer","Control-tower reporting built on ERP data rather than exported spreadsheets."],
    ["Tool selection, if needed","A vendor-neutral requirements brief when a planning tool is genuinely required."]
  ],
  deliverables:["Process gap report","Master-data standards","MRP enablement roadmap","Reporting layer","Tool selection brief"],
  outcomes:[["1","version of stock across system and shelf"],["Planning","back inside the ERP"],["Fewer","manual reports each month"]],
  duration:"Audit in 4–6 weeks", lead:"Roshan R., with systems partners", cases:["sop-uplift"]
},
{
  id:"gtm", plain:"Distributors, credit and getting paid", pillar:"strategic", name:"Sales and Distribution Operations",
  tagline:"Sell through the season. Collect before the next one.",
  problem:[
    "Channel credit runs long, and what farmers actually buy decides what comes back. At 130 to 150 days of DSO, growth eats cash.",
    "Schemes pile up with no measured payback. Returns spike after a weak monsoon. Targets push stock into the channel, not through it."
  ],
  signs:["DSO above 120 days","Heavy returns at season end","Schemes launched without measuring payback","Distributor stock is unknown","Territory plans aren't linked to crop data"],
  method:[
    ["Channel health review","Distributor stock, liquidation and credit exposure, district by district."],
    ["Credit and collections","A credit policy by distributor tier and a collection cadence tied to the crop cycle."],
    ["Scheme effectiveness","Which schemes moved product to farmers and which only moved it to distributors."],
    ["Territory planning","Targets built from crop area, pest pressure and historic liquidation."],
    ["Launches and market entry","Go-to-market plans for new molecules, and India entry plans for Japanese, European and Chinese companies."]
  ],
  deliverables:["Channel health dashboard","Credit and collection policy","Scheme playbook","Territory plan","Market-entry plan for new entrants"],
  outcomes:[["15–30 days","reduction in DSO"],["Lower","season-end returns"],["Measured","payback on every scheme"]],
  duration:"10–14 weeks", lead:"Chaitanya Dhareshwar", cases:["channel-dso"]
},
{
  id:"readiness", plain:"Getting ready for investors", pillar:"strategic", name:"PE and IPO Operational Readiness", isNew:true,
  tagline:"Fix your operations before the investors' diligence team finds the problems.",
  problem:[
    "Investors and bankers now look past the P&L at how the business runs: stock quality, forecast discipline, plant reliability, governance.",
    "Companies that haven't looked first lose value, gain conditions or slip timelines. We run the diligence on you first, then help you fix what we find."
  ],
  signs:["A PE raise or IPO is planned within 12 to 36 months","Auditors are questioning inventory provisions","KPIs are defined differently across entities or plants","The group is restructuring or merging entities"],
  method:[
    ["Mock operational diligence","We review your operations through an investor's lens, using the questions their advisers will ask."],
    ["Red-flag report","Each issue ranked by its likely effect on valuation and deal terms."],
    ["Remediation plan","A 100-day action plan with owners, and a longer roadmap for structural fixes."],
    ["Standard KPIs and governance","One KPI pack and one set of definitions across every entity and plant."],
    ["Data room support","Operations sections of the data room and the management narrative behind them."]
  ],
  deliverables:["Operational readiness report","Red-flag register","Remediation roadmap","Standard KPI pack","Operations narrative for management"],
  outcomes:[["Before","investors find the issues, you have fixed them"],["1","KPI pack across all entities"],["Credible","operations story in the data room"]],
  duration:"Readiness review in 6–8 weeks", lead:"All partners", cases:["ipo-ready"]
},
{
  id:"people", plain:"Roles, skills and training", pillar:"people", name:"Organisation and Capability",
  tagline:"Clear owners and trained people, so the fixes hold after we leave.",
  problem:[
    "Supply chain teams in mid-size agrochem companies grew out of logistics and accounts. Roles overlap, reporting lines follow history, and planners spend the day moving numbers between spreadsheets.",
    "A process nobody owns dies. We fix ownership first, then train the people who will run it."
  ],
  signs:["The supply chain head doesn't control planning or warehouses","Planners mostly do data entry","There is no training beyond learning on the job","One person holds roles that should check each other"],
  method:[
    ["Role and structure design","Who owns the plan, the stock and the service level, and who they report to."],
    ["Skills assessment","Where each team stands on planning, inventory, warehousing and analytics."],
    ["Training programme","Workshops on S&OP, inventory management, warehouse practice and data analysis, built on your own data."],
    ["Coaching through live cycles","We coach your team through their first real planning cycles."],
    ["Succession for key roles","Back-ups for the roles the business can't run without."]
  ],
  deliverables:["Target organisation structure","Role charters and KPIs","Training curriculum and workshops","Capability scorecard"],
  outcomes:[["Clear","ownership of plan, stock and service"],["Trained","planners who analyse, not just enter data"],["Processes","that survive staff changes"]],
  duration:"6–10 weeks, with training alongside other work", lead:"Ramakrishnan A.R. and Chaitanya Dhareshwar", cases:[]
}
];

const CASES = [
{
  id:"depot-network", scenario:true, services:["network"],
  kicker:"Engagement scenario · Inventory and network",
  title:"Clearing aged stock from a sprawling depot network",
  client:"Typical profile · formulator · ₹500–1,000 Cr revenue · 30+ depots",
  kpi:["40–60%","less aged stock within 12 months*"],
  challenge:[
    "A decade of state-by-state growth leaves 30 or more depots, each stocking the full range. After a weak monsoon, a fifth of the stock can sit past 180 days and year-end write-offs climb.",
    "Depot managers often report to regional sales heads, whose targets reward stocking up rather than selling through."
  ],
  did:[
    ["Age every batch","Stock at risk mapped by depot, SKU and expiry date in the first three weeks."],
    ["Run a 90-day liquidation drive","Stock moved to districts with demand, targeted schemes, and clear write-off decisions for the rest."],
    ["Move to hub and spoke","Five or six mother depots feeding smaller ones, sized to district demand."],
    ["Fix warehouse governance","Depots report to Supply Chain, with FEFO and monthly cycle counts."]
  ],
  results:[["40–60%","less stock older than 180 days"],["₹25–40 Cr","working capital released"],["15–20%","lower depot operating cost"],["95%","service level held through peak season"]]
},
{
  id:"sop-uplift", scenario:true, services:["sop","people"],
  kicker:"Engagement scenario · S&OP and demand planning",
  title:"Lifting forecast accuracy over two seasons",
  client:"Typical profile · crop protection marketer · ₹1,000–2,000 Cr revenue · pan-India",
  kpi:["+15–25 pts","forecast accuracy*"],
  challenge:[
    "Sales, Production and Finance each run their own plan. Kharif builds are set in a single meeting early in the year and never revisited, so the company carries stock-outs and excess stock in the same season.",
    "A new supply chain head wants an outside baseline and a process that will outlast any one person."
  ],
  did:[
    ["Set an honest baseline","Accuracy re-measured at SKU × depot × month. It is usually 10–20 points below the monthly report."],
    ["Install a monthly S&OP cycle","Four meetings a month, with the executive review chaired by the CEO."],
    ["Build the planning tool","A statistical baseline plus crop-area and rainfall signals, owned by trained demand planners."],
    ["Stand up the control tower","Eight to ten KPIs, each with one owner and an exception trigger."]
  ],
  results:[["+15–25 pts","forecast accuracy over two seasons"],["10–20%","lower safety stock"],["30–40%","fewer peak-season stock-outs"],["1","signed plan every month"]]
},
{
  id:"plant-cost", scenario:true, services:["manufacturing"],
  kicker:"Engagement scenario · Manufacturing and cost",
  title:"Cutting conversion cost at a formulation plant",
  client:"Typical profile · formulation and technical manufacturer · ₹300–800 Cr revenue",
  kpi:["8–15%","lower conversion cost*"],
  challenge:[
    "The plant runs 150 or more SKUs in short seasonal campaigns. Management is planning a new line to meet peak demand and books toll manufacturers at short notice every June.",
    "Nobody can say what it costs to make a litre of any given product."
  ],
  did:[
    ["Build a cost-to-make model","Conversion cost for every SKU and line, from batch records."],
    ["Cut changeover time","SMED on the busiest lines, with standard cleaning protocols."],
    ["Plan in campaigns","Production sequenced from the monthly plan, with product families grouped."],
    ["Set make-vs-toll rules","Tolling partners qualified and contracted months ahead of the season."]
  ],
  results:[["30–50%","shorter changeovers on the busiest lines"],["10–20%","more effective capacity"],["Deferred","capex on a new line"],["8–15%","lower conversion cost"]]
},
{
  id:"ipo-ready", scenario:true, services:["readiness","people"],
  kicker:"Engagement scenario · PE and IPO readiness",
  title:"Getting operations ready before an IPO",
  client:"Typical profile · PE-backed agrochemical company · ₹1,000–3,000 Cr revenue · multiple plants",
  kpi:["70–80%","of red flags closed before diligence*"],
  challenge:[
    "The company plans to file within 18 months. Its plants and sales entities measure inventory, yield and service in different ways, and auditors have questioned the inventory provisions.",
    "The investor wants operational issues found and fixed before the bankers' diligence begins."
  ],
  did:[
    ["Run a mock operational diligence","Four to six weeks reviewing operations through the lens of an investor's adviser."],
    ["Build a red-flag register","Every issue ranked by its likely effect on valuation and deal terms."],
    ["Execute a 100-day plan","Owners and deadlines for every issue that can be closed quickly."],
    ["Standardise KPIs","One set of definitions across plants and entities."]
  ],
  results:[["20–30","red flags typically found"],["70–80%","closed before banker diligence"],["1","inventory provisioning policy"],["1","KPI pack across plants and entities"]]
},
{
  id:"channel-dso", scenario:true, services:["gtm"],
  kicker:"Engagement scenario · Sales and distribution",
  title:"Taking 20–30 days out of DSO",
  client:"Typical profile · crop protection marketer · ₹200–600 Cr revenue · regional",
  kpi:["20–30 days","lower DSO*"],
  challenge:[
    "DSO has drifted past 150 days. The company runs dozens of schemes a year, and season-end returns erode margins after every weak monsoon.",
    "Leadership worries that tightening credit will push distributors to competitors."
  ],
  did:[
    ["Review channel health","Distributor stock and liquidation tracked district by district."],
    ["Introduce tiered credit","Limits and terms by distributor tier, with collections timed to harvests."],
    ["Clean up schemes","Payback measured on every scheme, and the weak ones dropped."],
    ["Rebuild territory targets","Targets set from crop area and historic liquidation."]
  ],
  results:[["20–30 days","lower DSO"],["20–30%","fewer season-end returns"],["50–60%","fewer schemes, each with measured payback"],["Minimal","distributor attrition"]]
}
];
const FOOTNOTE = "*Indicative ranges based on industry benchmarks. Actual results depend on company size, portfolio and operating complexity.";
const TIME_NOTE = "*Typical durations. Actual timelines depend on company size, number of sites and operating complexity.";

const TEAM = [
  {i:"RA", name:"Ramakrishnan A.R.", li:"https://www.linkedin.com/in/ramesh-ramakrishnan-960a8927/", role:"Managing Partner", yrs:"35+", cos:["Bayer CropScience","Aventis","AgrEvo","Kopran","USV","Cipla"], bio:"35+ years in supply chain across Bayer CropScience, Aventis, AgrEvo, Kopran, USV and Cipla. Started in a warehouse and rose to Planning Lead for seeds and agrochemicals at Bayer, including three years running regional supply from Singapore. Leads GreyArc's planning, S&OP and inventory work."},
  {i:"RS", name:"Rajesh B. Shah", li:"https://www.linkedin.com/in/rajesh-shah-3471374/", role:"Founding Partner", yrs:"40+", cos:["Bayer CropScience","Aventis","AgrEvo","Hoechst","Neogen Chemicals"], bio:"40+ years running chemical and agrochemical plants across Bayer CropScience, Aventis, AgrEvo and Hoechst. Headed Product Supply for South Asia at Bayer and led the operations side of the Monsanto integration. Independent Director at Neogen Chemicals. Leads plant, cost and toll manufacturing work."},
  {i:"CD", name:"Chaitanya Dhareshwar", li:"https://in.linkedin.com/in/chaitanya-dhareshwar-70393a29", role:"Founding Partner", yrs:"40+", cos:["Bayer CropScience","Hoechst","AgrEvo","Aventis","GSP Crop Science","SML Limited"], bio:"40+ years in crop protection marketing across Bayer CropScience, Hoechst, AgrEvo, Aventis, GSP Crop Science and SML Limited. Headed horticulture crop strategy for Bayer across India, Bangladesh and Pakistan. Advises Indian, Japanese, Chinese and European companies on entering and scaling in India. Co-author of Earn Billions in Agri Business."},
  {i:"RR", name:"Roshan R.", li:"https://in.linkedin.com/in/roshan-ramakrishnan-71a17515a", role:"Founder & CEO", yrs:"10", tag:"Delivery & analytics", cos:["VMware","75F","Tranzact","Repairs24"], bio:"Founded GreyArc after roles at Tranzact, 75F and VMware, where he was a forecast analyst. Co-founder of Repairs24, a corporate vehicle asset management platform. Mechanical engineer from NIT Jamshedpur, with an executive programme at IIM Kozhikode. Leads delivery and the data work behind every finding."},
  {i:"AC", name:"Arnab Chowdhury", li:"https://in.linkedin.com/in/arnabchowdhury1", role:"Finance Partner", yrs:"14+", tag:"Finance & cash flow", cos:["Carrier","Nike","Agio","75F"], bio:"14+ years in finance and FP&A across Carrier, Nike, Agio and 75F. Looks after GreyArc's commercial terms and cash flow, and joins engagement kickoffs."}
];

const ARTICLES = [
  {id:"accuracy", date:"Sep 2026", read:"6 min", title:"Your forecast accuracy is probably lower than your KPI says",
   sum:"Company-level accuracy hides the errors that cost money. Checked per product, per depot, per month, most crop protection companies are 10 to 20 points worse than they think.",
   body:["When accuracy is measured at company or product-family level, over-forecasts in one state cancel out under-forecasts in another. The report looks healthy while depots are short in one place and overstocked in the next.",
   "Stock sits at a specific SKU in a specific depot in a specific month, so that is where accuracy should be measured. Weight errors by volume, measure against the plan that was actually used to make production decisions, and track bias separately from error.",
   "Rebuilt at that level, the figure is usually lower than the tracker shows, often by 10 points or more. That gap isn't a data error. It's a method choice that can hide the problem for years."]},
  {id:"warehouses", date:"Aug 2026", read:"5 min", title:"Why warehouses that report to Sales end up full of old stock",
   sum:"The reporting line of a depot decides whether aged stock gets found early or written off late.",
   body:["Sales teams are measured on what goes out to distributors. When depots report to them, stock is something to have on hand for the next order, not something to keep healthy.",
   "No one is rewarded for flagging product that has missed its season, so it waits. By the time it surfaces it is past 180 days and the options are a heavy discount or a write-off.",
   "Moving depots to Supply Chain doesn't fix this by itself, but it makes one person accountable for stock health. Add FEFO, monthly cycle counts and a depot scorecard, and the problem becomes visible every month instead of once a year."]},
  {id:"kharif", date:"Jul 2026", read:"4 min", title:"The Kharif hangover: planning for the stock the monsoon leaves behind",
   sum:"Every weak or late monsoon leaves stock in the wrong districts. Companies that plan for the leftovers recover far more of their cash.",
   body:["Pre-season builds are sized for a normal monsoon. When rain arrives late or unevenly, demand shifts between districts within weeks, and the stock doesn't follow.",
   "Plan liquidation before the season ends. Decide by September which Kharif SKUs can move into Rabi, which districts can absorb stock, and which schemes are worth running.",
   "Treat the leftovers as a planned scenario and not a surprise. It is the cheapest working capital release most agrochem companies have available."]}
];
const svc = id => SERVICES.find(s => s.id === id);
const cs = id => CASES.find(c => c.id === id);
const tag = c => c.live ? '<span class="tag live">Live engagement</span>' : '<span class="tag illus">Illustrative</span>';

function caseCard(c){
  return `<a class="case-card" href="#case-${c.id}">${photo(CASE_IMG[c.id])}<div class="cc-body"><p class="cc-kicker">${c.kicker}</p><h3>${c.title}</h3><p class="client">${c.client}</p>
  <div class="kpi"><b>${c.kpi[0]}</b><span>${c.kpi[1]}</span></div></div></a>`;
}
function ctaBand(h, sub){
  return `<section class="band-navy on-navy"><div class="wrap cta-band"><div><p class="eyebrow">Start small</p><h2 style="margin-top:12px">${h}</h2>${sub?`<p class="lede" style="margin-top:14px">${sub}</p>`:`<p class="lede" style="margin-top:14px">A workshop, a stock clearance sprint or a six-week diagnostic. You decide what comes next.</p>`}</div>
  <div class="hero-actions" style="margin-top:0"><a class="btn btn-accent" href="#contact">Talk to us</a><a class="btn btn-ghost" href="#approach">Ways to start</a></div></div></section>`;
}
function pageHead(crumbs, eyebrow, h1, lede){
  return `<div class="page-head"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
  ${eyebrow?`<p class="eyebrow" style="margin-top:18px">${eyebrow}</p>`:""}<h1>${h1}</h1>${lede?`<p class="lede">${lede}</p>`:""}</div></div>`;
}

const PAIN_ROLES = [["all","All"],["depot","Depot & warehouse"],["planning","Planning"],["plant","Plant"],["sales","Sales"],["finance","Finance"],["leadership","Leadership"]];
const PAINS = [
 {r:"depot", who:"Depot in-charge", q:"The system says 200 cartons. The shelf has 140.", fix:"systems"},
 {r:"depot", who:"Warehouse supervisor", q:"We find the expired stock when someone finally counts it.", fix:"liquidation"},
 {r:"depot", who:"Logistics", q:"Same product: short in Pune, piling up in Nagpur.", fix:"network"},
 {r:"planning", who:"Demand planner", q:"Sales gave us a number. Then changed it three times.", fix:"sop"},
 {r:"planning", who:"Supply planner", q:"The real plan lives in someone's Excel, not in SAP.", fix:"systems"},
 {r:"plant", who:"Plant head", q:"Four months we can't keep up. The rest of the year, the line waits.", fix:"manufacturing"},
 {r:"plant", who:"Production manager", q:"Peak season, and we're still hunting for a toll manufacturer.", fix:"manufacturing"},
 {r:"plant", who:"Purchase", q:"One late shipment of technical, and the whole launch slips.", fix:"procurement"},
 {r:"sales", who:"Area sales manager", q:"The distributor has our stock and still hasn't paid.", fix:"gtm"},
 {r:"sales", who:"Zonal manager", q:"After a weak monsoon, half of it comes back as returns.", fix:"gtm"},
 {r:"finance", who:"Accounts", q:"We only see the write-off at year-end.", fix:"liquidation"},
 {r:"finance", who:"Finance head", q:"Sales went up 12%. The bank balance didn't.", fix:"network"},
 {r:"leadership", who:"Promoter", q:"We doubled in five years. The way we work didn't change at all.", fix:"people"},
 {r:"leadership", who:"CFO", q:"The investors' team arrives next quarter. Are our numbers ready?", fix:"readiness"}
];
const SITUATIONS = [
 {id:"new-leader", n:"01", title:"You've just been brought in to fix things",
  short:"You're the new supply chain or operations head. The owner wants results by next season. You can't yet see the whole picture.",
  sounds:["Every team gives me a different number.","I need quick wins before Kharif.","I can't tell the owner how bad it is without proof."],
  what:["You inherit years of habits. The reports look fine. Every department has its own numbers. The people who know where the problems are have learned to keep quiet.",
   "Change from the inside is slow while you're still earning trust. An outside view built on data gives you facts to stand on and takes the politics out of your first conversation with the owner."],
  help:[["An independent baseline in six weeks","Numbers rebuilt from your own ERP data and depot visits, so the discussion is about facts, not opinions."],["Quick wins you can show","Usually old-stock clearance and a simple monthly planning meeting, both visible within a season."],["A plan the owner signs","Every finding sized in rupees, with a business case and a sequence of work you can defend."]],
  start:["Six-week diagnostic","Fixed fee. Findings in rupees, presented to you first."],
  services:["sop","network","people"], cs:"depot-network"},
 {id:"stuck-stock", n:"02", title:"Your business is established, but the stock won't move",
  short:"Years of steady growth. The same ways of working. More money stuck in depots every season.",
  sounds:["We've always done it this way.","Write-offs are just part of this business.","Every depot keeps every product."],
  what:["Depot networks grow one state at a time. Ten years later there are thirty depots, each holding almost everything, most of them reporting to Sales. Nobody is measured on the health of the stock, so old product waits.",
   "It never feels like a crisis because the loss is spread across depots and years. Added up, it is often the largest pool of cash in the company."],
  help:[["A stock clearance sprint","Every batch at risk found, valued and given an owner, then cleared over 30 to 45 days."],["A leaner depot network","The right number of depots in the right places, with a business case behind each change."],["Clear ownership of stock","Depots reporting to Supply Chain, simple dispatch rules and a monthly scorecard, so it doesn't build up again."]],
  start:["Stock clearance sprint","30–45 days. Starts paying back before it ends."],
  services:["liquidation","network","gtm"], cs:"depot-network"},
 {id:"listing", n:"03", title:"You're preparing to list, or you've just listed",
  short:"Investors now look at how the business runs, not just the profit. Every quarter is compared with the last.",
  sounds:["The auditors keep questioning our inventory.","Each plant reports a different way.","Profit dipped last quarter and we have to explain why."],
  what:["Bankers and investors now send people into plants and depots. Stock quality, how good the plan is, plant reliability and how decisions get made all come up in their review.",
   "Companies that haven't looked first get surprised: lower valuations, added conditions, slipped timelines. After listing, the same issues show up as missed quarters."],
  help:[["A mock investor review","We look at your operations the way an investor's adviser would, before they do."],["A ranked list of red flags","Each issue ranked by how much it could cost you in valuation or credibility."],["A 100-day fix plan","Owners and deadlines for everything that can be closed quickly, and one set of KPIs across plants."]],
  start:["Readiness review","6–8 weeks. A red-flag list before anyone else writes one."],
  services:["readiness","sop","manufacturing"], cs:"ipo-ready"}
];
const OFFERS = [
 ["Team workshop","A half or full day for your planning, depot or sales team, on your own data. They leave with fixes to use on Monday.","1 day · fixed fee"],
 ["Stock clearance sprint","We find the stock at risk, decide what to move, discount, re-work or write off, and clear it before it expires.","30–45 days*"],
 ["Diagnostic","Your plans, depots, plants and cash, examined end to end. Every finding sized in rupees.","4–8 weeks* · fixed fee"],
 ["Monthly retainer","A partner in your monthly planning and review meetings. Stop any month.","Monthly · stop anytime"]
];
function painsHTML(){
  return `<div class="filter" role="group" aria-label="Filter by area">${PAIN_ROLES.map((r,i)=>`<button type="button" data-r="${r[0]}" aria-pressed="${i===0}">${r[1]}</button>`).join("")}</div>
  <div class="pains">${PAINS.map(p=>`<a class="pain" data-r="${p.r}" href="#svc-${p.fix}"><q>${p.q}</q><span class="who">${p.who}</span><span class="go">${svc(p.fix).plain}<span aria-hidden="true">→</span></span></a>`).join("")}</div>`;
}
function bindPains(){
  const bs=[...document.querySelectorAll(".filter button[data-r]")]; if(!bs.length) return;
  bs.forEach(b=>b.addEventListener("click",()=>{ const r=b.dataset.r; bs.forEach(x=>x.setAttribute("aria-pressed",x===b));
    document.querySelectorAll(".pain").forEach(c=>{ c.hidden = !(r==="all" || c.dataset.r===r); }); }));
}
function doorsHTML(){
  return `<div class="doors">${SITUATIONS.map(d=>`<a class="door" href="#sit-${d.id}"><span class="n">${d.n}</span><h3>${d.title}</h3><p>${d.short}</p><ul>${d.sounds.map(x=>`<li>"${x}"</li>`).join("")}</ul><span class="go">This is us →</span></a>`).join("")}</div>`;
}
function offersHTML(){
  return `<div class="offers">${OFFERS.map(o=>`<div class="offer"><h3>${o[0]}</h3><p>${o[1]}</p><p class="meta">${o[2]}</p></div>`).join("")}</div><p class="fine" style="font-family:var(--sans)">${TIME_NOTE}</p>`;
}

/* ---------- HOME ---------- */
const ICON = {
  plan:'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  ops:'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 10l9-6 9 6v10H3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M8 20v-6h8v6" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  people:'<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17" cy="9" r="2.6" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.6 1.4-4.6 4-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
};
/* Hero animation: product flows out to the farmer, cash should flow back.
   Two places where cash gets stuck pulse, and GreyArc frees them. */
function heroSVG(){
  const B="#0D5578", O="#FD964B", T="#C5DAE6", L="#4A6273", X=[70,225,380,530], Y=118;
  const tile=(x,lab,glyph)=>`<g><rect x="${x-34}" y="${Y-34}" width="68" height="68" rx="16" fill="#fff" stroke="${T}" stroke-width="2"/>${glyph(x)}<text x="${x}" y="${Y+56}" text-anchor="middle" fill="${L}" font-size="11.5" font-family="IBM Plex Mono, monospace" letter-spacing="1.2">${lab}</text></g>`;
  const g={
    plant:x=>`<g fill="${B}"><path d="M${x-20} ${Y+16}V${Y-2}l10-7v7l10-7v7l10-7v-6h6v29z"/><rect x="${x-14}" y="${Y+4}" width="6" height="6" fill="#fff"/><rect x="${x-2}" y="${Y+4}" width="6" height="6" fill="#fff"/></g><circle class="hx-smoke" cx="${x+13}" cy="${Y-20}" r="4" fill="${T}"/>`,
    depot:x=>`<path d="M${x-22} ${Y-4}L${x} ${Y-18}L${x+22} ${Y-4}V${Y+16}H${x-22}z" fill="${B}"/><rect x="${x-9}" y="${Y+2}" width="18" height="14" fill="#fff" opacity=".9"/>`,
    dist:x=>`<rect x="${x-18}" y="${Y-6}" width="36" height="22" rx="2" fill="#fff" stroke="${B}" stroke-width="3"/><path d="M${x-22} ${Y-6}L${x-17} ${Y-17}H${x+17}L${x+22} ${Y-6}z" fill="${O}"/><rect x="${x-5}" y="${Y+3}" width="10" height="13" fill="${B}"/>`,
    farm:x=>[0,1,2,3].map(i=>`<g class="hx-sway" style="transform-origin:${x-15+i*10}px ${Y+16}px;animation-delay:${-i*.4}s"><path d="M${x-15+i*10} ${Y+16}Q${x-16+i*10} ${Y} ${x-15+i*10} ${Y-10}" stroke="#3E8E5A" stroke-width="2.4" fill="none"/><path d="M${x-15+i*10} ${Y+2}q-7-5-8 2z M${x-15+i*10} ${Y-3}q7-6 8 1z" fill="#5DAA72"/></g>`).join("")+`<circle cx="${x+17}" cy="${Y-19}" r="6" fill="${O}"/>`
  };
  const goods = `<path id="hxG" d="M${X[0]+36} ${Y} H${X[3]-36}" stroke="${T}" stroke-width="2.5" stroke-dasharray="5 7" fill="none" class="lane"/>`;
  const cash  = `<path id="hxC" d="M${X[3]} ${Y+72} C ${X[3]} 300, ${X[0]} 300, ${X[0]} ${Y+72}" stroke="#F6CFAE" stroke-width="2.5" stroke-dasharray="5 7" fill="none" class="lane"/>`;
  const box=(d)=>`<rect x="-7" y="-7" width="14" height="14" rx="3" fill="${B}"><animateMotion dur="4.2s" begin="${d}s" repeatCount="indefinite" rotate="0"><mpath href="#hxG" xlink:href="#hxG"/></animateMotion></rect>`;
  const coin=(d)=>`<g><circle r="9.5" fill="${O}"/><text y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" font-family="Manrope, sans-serif">₹</text><animateMotion dur="5.2s" begin="${d}s" repeatCount="indefinite"><mpath href="#hxC" xlink:href="#hxC"/></animateMotion></g>`;
  const stuck=(x,cls,lab1,lab2,icon)=>`<g class="hx-stuck ${cls}"><circle cx="${x}" cy="${Y+120}" r="30" fill="#FFF0E4" stroke="${O}" stroke-width="2" class="hx-ring"/>${icon(x,Y+120)}<text x="${x}" y="${Y+168}" text-anchor="middle" fill="#A9520F" font-size="12.5" font-weight="700" font-family="Manrope, sans-serif">${lab1}</text><text x="${x}" y="${Y+184}" text-anchor="middle" fill="${L}" font-size="11.5" font-family="Manrope, sans-serif">${lab2}</text></g>`;
  const boxes=(x,y)=>`<g fill="${O}"><rect x="${x-14}" y="${y-2}" width="12" height="12" rx="2"/><rect x="${x+1}" y="${y-2}" width="12" height="12" rx="2"/><rect x="${x-7}" y="${y-15}" width="12" height="12" rx="2" opacity=".8"/></g>`;
  const clock=(x,y)=>`<g fill="none" stroke="${O}" stroke-width="2.4"><circle cx="${x}" cy="${y}" r="12"/><path d="M${x} ${y-7}V${y}l5 4" stroke-linecap="round" class="hx-hand"/></g>`;
  return `<svg class="hx-svg" viewBox="0 0 600 340" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="Product moves from plant to depot, distributor and farmer. Cash flows back, but some gets stuck in old stock at depots and in late distributor payments. GreyArc frees it.">
    ${goods}${cash}
    <path d="M${X[1]} ${Y+40} V${Y+88}" stroke="${O}" stroke-width="2" stroke-dasharray="3 4"/><path d="M${X[2]} ${Y+40} V${Y+88}" stroke="${O}" stroke-width="2" stroke-dasharray="3 4"/>
    ${[0,1.05,2.1,3.15].map(box).join("")}
    ${[0,1.3,2.6,3.9].map(coin).join("")}
    ${tile(X[0],"PLANT",g.plant)}${tile(X[1],"DEPOT",g.depot)}${tile(X[2],"DISTRIBUTOR",g.dist)}${tile(X[3],"FARMER",g.farm)}
    ${stuck(X[1],"s1","Stuck in old stock","sold late or written off",boxes)}
    ${stuck(X[2],"s2","Stuck with distributors","paid 30+ days late",clock)}
    <g class="hx-tag"><rect x="227" y="308" width="150" height="30" rx="15" fill="${B}"/><text x="302" y="328" text-anchor="middle" fill="#fff" font-size="13" font-weight="700" font-family="Manrope, sans-serif">GreyArc frees it</text></g>
    <g font-family="Manrope, sans-serif" font-size="11.5" fill="${L}"><rect x="20" y="16" width="11" height="11" rx="2" fill="${B}"/><text x="38" y="26">Product</text><circle cx="104" cy="21.5" r="6.5" fill="${O}"/><text x="116" y="26">Cash</text></g>
  </svg>`;
}
const WORKED_AT = ["Bayer CropScience","Monsanto","Aventis","AgrEvo","Hoechst","GSP Crop Science","SML Limited","Neogen Chemicals","Cipla","USV","Kopran","Carrier","VMware","Nike","Agio","75F","Tranzact"];
function xpBand(){
  const row = WORKED_AT.map(n=>`<li>${n}</li>`).join("");
  return `<section class="xp-band" aria-label="Where our partners have worked"><div class="wrap xp-in"><p class="xp-h">Where our partners have worked</p>
    <div class="xp-marquee"><ul class="xp-track">${row}</ul><ul class="xp-track" aria-hidden="true">${row}</ul></div></div></section>`;
}
const HOME_FAQ = [
  ["What does an agrochemical consulting firm like GreyArc do?",
   `We help crop protection and agrochemical companies free the cash and capacity tied up in operations: <a href="/agrochemical-sop">S&amp;OP and demand planning</a>, <a href="/pesticide-inventory-management">inventory</a>, <a href="/agrochemical-warehousing-consulting">warehousing</a> and <a href="/agrochemical-depot-network-design">depot networks</a>, stock clearance, plant cost and capacity, procurement, ERP planning and distributor credit. We size every problem in rupees of <a href="/agrochemical-working-capital">working capital</a> and margin, then fix it with your team.`],
  ["Which companies do you work with?",
   `Agrochemical manufacturers, formulators and marketers, mostly with annual sales of ₹500–2,000 Cr, in India and in export markets including <a href="/markets/southeast-asia">Southeast Asia</a>, the <a href="/markets/middle-east">Middle East</a> and <a href="/markets/europe">Europe</a>.`],
  ["Who does the work?",
   `Partners lead every engagement and do the work themselves. Between them they have 135+ years in crop protection, chemicals and pharma, at companies including Bayer CropScience, Monsanto, Aventis, AgrEvo and Hoechst. <a href="/about">Meet the partners</a>.`],
  ["How long does a diagnostic take?",
   `A diagnostic across head office, plants and depots takes 4–8 weeks for a fixed fee. If you want to start smaller, a one-day workshop on your own data or a 30–45 day stock clearance sprint are both options.`],
  ["How is GreyArc different from a generalist consulting firm?",
   `We work only in agrochemicals. Our partners have run the supply chains, plants and sales teams we now fix, so we skip the months a generalist spends learning the season, the channel and the regulations. Read more on our <a href="/agrochemical-supply-chain-consulting">agrochemical supply chain consulting</a> work.`],
  ["Do you keep our information confidential?",
   `Yes. We sign a mutual NDA before discovery, and we never use client names or client data in our marketing.`]
];
function faqHTML(){ return `<div class="faq">${HOME_FAQ.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div>`; }
const STOPS = [
  ["Plant", "Lines wait off-season and can't keep up in peak. Toll makers are found too late.", ["manufacturing","procurement"]],
  ["Mother depot", "Stock is built on a plan that changes every week.", ["sop"]],
  ["Feeder depots", "The same product is short in one depot and ageing in the next.", ["network","liquidation"]],
  ["Distributors", "Stock sits with distributors, payment comes late and returns follow a weak monsoon.", ["gtm"]],
  ["Farmer", "Demand moves with the rain. The plan and the ERP don't.", ["sop","systems"]]
];
function home(){
  const pill = PILLARS.map(p => `<div class="pillar"><p class="eyebrow">${p.id==="people"?"People":p.id==="strategic"?"Planning":"Operations"}</p><h3>${p.name}</h3><p>${p.desc}</p>
    <ul>${SERVICES.filter(s=>s.pillar===p.id).map(s=>`<li><a href="#svc-${s.id}">${s.plain}<span aria-hidden="true">→</span></a></li>`).join("")}</ul></div>`).join("");
  return `
  <section class="hero hx"><div class="wrap hx-wrap">
    <div class="hx-copy">
      <h1><span class="eyebrow h1-kicker">Agrochemical consulting for crop protection companies</span>We free up the cash stuck between your plant and the <em>farmer.</em></h1>
      <p class="hx-lede">Our partners ran supply chains, plants and sales in this industry. We find where your money is stuck, put a rupee figure on it, and fix it with your team.</p>
      <div class="hx-pillars">
        <a href="#svc-sop" class="hx-p"><i aria-hidden="true">${ICON.plan}</i><b>Planning</b><span>One monthly plan everyone signs</span></a>
        <a href="#svc-network" class="hx-p"><i aria-hidden="true">${ICON.ops}</i><b>Operations</b><span>Stock, depots, plants, ERP</span></a>
        <a href="#svc-people" class="hx-p"><i aria-hidden="true">${ICON.people}</i><b>People</b><span>Owners and skills that hold</span></a>
      </div>
      <div class="hero-actions"><a class="btn btn-accent" href="#contact">Talk to a partner</a><a class="btn btn-ghost" href="#plant-to-field">See what we fix ↓</a></div>
    </div>
    <div class="hx-visual">${heroSVG()}</div>
    <div class="proof hx-proof">
      <div><div class="big num">₹500–2,000<small>Cr</small></div><p>the size of agrochemical company we work with</p></div>
      <div><div class="big num"><span data-count="135">135</span>+<small>yrs</small></div><p>of partner experience across multinationals and Indian leaders</p></div>
      <div><div class="big num"><span data-count="4">4</span>–<span data-count="8">8</span><small>wks</small></div><p>for a diagnostic, with every finding sized in rupees</p></div>
      <div><div class="big num"><span data-count="1">1</span><small>day</small></div><p>workshop on your own data, if you want to start small</p></div>
    </div>
  </div></section>
  ${xpBand()}

  <section class="band-tint" id="plant-to-field"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">What we fix, from plant to field</p><h2>Every pack passes five stops before it reaches a farmer. We fix what goes wrong at each one.</h2>
    <p class="lede">The weather makes every miss look like bad luck. Underneath, the same gaps repeat: no single monthly plan, depots nobody owns, and an ERP that records invoices while the real planning happens in Excel.</p></div>
    <div class="flow-card" style="background:#fff">${flowHTML()}</div>
    <div class="stops">${STOPS.map((t,i)=>`<div class="stop" tabindex="0" data-stop="${i}"><p class="stop-n"><span>${String(i+1).padStart(2,"0")}</span>${t[0]}</p><p class="stop-bad">${t[1]}</p><ul>${t[2].map(id=>`<li><a href="#svc-${id}">${svc(id).plain}<span aria-hidden="true">→</span></a></li>`).join("")}</ul></div>`).join("")}</div>
    <div class="pillars">${pill}</div>
  </div></section>

  <section><div class="wrap">
    <div class="sec-split"><div class="sec-head"><p class="eyebrow">Sound familiar?</p><h2>If you work in this industry, you've heard these.</h2>
    <p class="lede">Pick your area. Each line points to a bigger problem underneath, and most cost more than anyone has measured.</p></div>
    <div class="season" aria-label="Illustrative chart of seasonal demand against stock on hand">
        <div class="season-top"><h3>Where the money gets stuck</h3>
          <div class="legend"><span><i style="background:#9FC0D3"></i>What farmers buy</span><span><i style="background:#FD964B;height:3px"></i>Stock you hold</span></div></div>
        <svg id="seasonSvg" viewBox="0 0 520 270" role="img" aria-label="Demand peaks in Kharif and Rabi while stock stays high after each peak"></svg>
        <p class="cap">A typical year for a mid-size formulator, April to March</p>
      </div>
    </div></div>
    ${painsHTML()}
  </div></section>

  <section class="band-tint"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Where are you right now?</p><h2>Most companies we meet are in one of three places.</h2></div>
    ${doorsHTML()}
  </div></section>

  <section class="band-navy on-navy"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">What is waiting costing you?</p><h2>Put a rough number on it</h2>
    <p class="lede">Pick a problem and set the sliders to your company. These are estimates. A diagnostic replaces them with your real numbers.</p></div>
    <div class="calc-tabs" role="tablist" aria-label="Choose a problem">${LEVERS.map((l,i)=>`<button type="button" role="tab" id="tab-${l.id}" data-l="${l.id}" aria-selected="${i===0}">${l.name}</button>`).join("")}</div>
    <div class="calc">
      <div class="calc-in">
        <div class="field"><label for="cRev">Annual sales <output id="oRev"></output></label><input id="cRev" type="range" min="200" max="5000" step="50" value="1000"><p class="hint">₹ Cr</p></div>
        <div id="calcFields" style="display:grid;gap:28px"></div>
      </div>
      <div class="calc-out" aria-live="polite">
        <h3 id="calcTitle" style="font-size:20px;color:var(--blue-ink);margin-bottom:6px"></h3>
        <div id="calcRows"></div>
        <p class="fine" id="calcAssume" style="font-family:var(--sans)"></p>
        <p class="fine" style="font-family:var(--sans)">${FOOTNOTE}</p>
      </div>
    </div>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Easy ways to start</p><h2>No big project needed to start.</h2>
    <p class="lede">Start small. See what it's worth. Then decide.</p></div>
    ${offersHTML()}
    <p style="margin-top:24px"><a class="btn btn-line" href="#approach">How a full engagement runs →</a></p>
  </div></section>

  <section class="band-tint"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Work</p><h2>What changes when operations get fixed</h2></div>
    <div class="cases">${["depot-network","sop-uplift","plant-cost"].map(id=>caseCard(cs(id))).join("")}</div>
    <p class="fine" style="font-family:var(--sans)">${FOOTNOTE}</p>
    <p style="margin-top:22px"><a class="btn btn-line" href="#work">See all our work →</a></p>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Partners</p><h2>Our partners have done these jobs themselves.</h2>
    <p class="lede">135+ years between them in planning, plants, sales and finance, from the storeroom floor to multinational leadership teams.</p></div>
    ${teamHTML(true)}
  </div></section>
  <section><div class="wrap"><div class="sec-split" style="align-items:start"><div class="sec-head"><p class="eyebrow">Questions</p><h2>Agrochemical consulting, answered.</h2>
    <p class="lede">What we do, who we work with and how an engagement starts.</p></div>${faqHTML()}</div></div></section>
  ${ctaBand("Find out what these problems cost you.")}`;
}

/* ---------- SITUATIONS ---------- */
function situations(){
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Your situation</span>`, "Your situation", "Where is your company right now?",
    "Pick the one closest to yours. We'll show you what's usually going on and where to start.")
  + `<section><div class="wrap">${doorsHTML()}
    <p class="anyone">None of these fits? Tell us what's happening in your own words.</p></div></section>`
  + `<section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Or start from what you see every day</p><h2>Sound familiar?</h2></div>${painsHTML()}</div></section>`
  + ctaBand("Not sure which one you are? Talk to us.");
}
function situationDetail(id){
  const d = SITUATIONS.find(x=>x.id===id); if(!d) return notFound();
  const c = cs(d.cs);
  return pageHead(`<a href="#home">Home</a><span>/</span><a href="#situations">Your situation</a><span>/</span><span>${d.n}</span>`, "Situation " + d.n, d.title, d.short)
  + `<section><div class="wrap detail"><main>
    <div><h2>Does this sound like you?</h2><ul class="signs">${d.sounds.map(x=>`<li>"${x}"</li>`).join("")}</ul></div>
    <div><h2>What's usually going on</h2><div class="prose">${d.what.map(p=>`<p>${p}</p>`).join("")}</div></div>
    <div><h2>How we help</h2><ol class="method">${d.help.map(m=>`<li><h4>${m[0]}</h4><p>${m[1]}</p></li>`).join("")}</ol></div>
    ${c?`<div><h2>Related work</h2><div class="cases" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${caseCard(c)}</div></div>`:""}
  </main>
  <aside class="side">
    <div class="side-box"><h4>A good first step</h4><div class="kv"><div>${d.start[0]}<span>${d.start[1]}</span></div></div></div>
    <div class="side-box"><h4>Services that usually help</h4><ul>${d.services.map(s=>`<li><a href="#svc-${s}">${svc(s).plain}</a></li>`).join("")}</ul></div>
    <div class="side-cta"><h3 style="font-size:24px">Talk to a partner</h3><p>A 45-minute call. We'll tell you straight whether we can help.</p><a class="btn btn-accent" href="#contact">Talk to us</a></div>
  </aside></div></section>`;
}

function stepsHTML(full){
  const S = [
    ["Phase 1","Audit","We map how the business really runs, using your ERP data and site visits, and size every finding in rupees. No solution design yet.","4–8 weeks* · fixed fee"],
    ["Phase 2","Solution","We design the processes, tools and organisation changes, with a business case your board can sign off.","8–12 weeks* · 30/40/30 milestones"],
    ["Phase 3","Implement","We roll out with your teams, site by site, and run the first live cycles alongside them.","3–9 months* · monthly retainer, stop anytime"],
    ["Phase 4","Sustain","Monthly governance reviews, KPI tracking and early warning, so results hold through the next season.","12 months+* · retainer, optional success fee"]
  ];
  return `<div class="steps">${S.map(s=>`<div class="step"><p class="k">${s[0]}</p><h3>${s[1]}</h3><p>${s[2]}</p>${full?`<p class="meta">${s[3]}</p>`:""}</div>`).join("")}</div>${full?`<p class="fine" style="font-family:var(--sans)">${TIME_NOTE}</p>`:""}`;
}
function teamHTML(short){
  return `<div class="team">${TEAM.map(t=>`<div class="person">${portrait(t)}<div class="p-body">
    ${t.yrs?`<div class="yrs num">${t.yrs}<small>years in industry</small></div>`:`<div class="yrs" style="font-size:22px;padding-block:9px">${(t.tag||"").replace("&","&amp;")}</div>`}
    <h3>${t.li?`<a class="p-li" href="${t.li}" target="_blank" rel="noopener" aria-label="${t.name} on LinkedIn">${t.name}<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg></a>`:t.name}</h3><p class="role">${t.role}</p>${short?`<p>${t.bio.split(". ")[0]}.</p>`:`<p>${t.bio}</p>`}</div></div>`).join("")}</div>`;
}
function portrait(t){
  const src = PARTNER_PHOTOS[t.i];
  return `<div class="portrait ${src?"has-photo":""}" id="pt-${t.i}"><span class="ini" aria-hidden="true">${t.i}</span>${src?`<img src="${src}" alt="${t.name}, ${t.role}, GreyArc agrochemical consultants">`:""}</div>`;
}
function bindPortraits(){
  document.querySelectorAll('.portrait input[type=file]').forEach(inp=>inp.addEventListener("change",()=>{
    const f=inp.files&&inp.files[0]; if(!f) return;
    const r=new FileReader(); r.onload=()=>{ const box=document.getElementById("pt-"+inp.dataset.p); const t=TEAM.find(x=>x.i===inp.dataset.p);
      box.classList.add("has-photo"); let im=box.querySelector("img"); if(!im){ im=document.createElement("img"); box.prepend(im); }
      im.src=r.result; im.alt="Portrait of "+t.name; PARTNER_PHOTOS[t.i]=r.result; };
    r.readAsDataURL(f);
  }));
}

function drawSeason(){
  const svg = document.getElementById("seasonSvg"); if(!svg) return;
  const M = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const D = [28,55,92,100,78,46,66,84,58,34,24,18];
  const S = [70,88,84,66,60,68,74,66,70,72,73,75];
  const x0=30, x1=510, y0=222, top=40, W=(x1-x0)/12, sc=v=>y0-(v/110)*(y0-top);
  let g = "";
  [0,50,100].forEach(v=>{ g+=`<line x1="${x0}" x2="${x1}" y1="${sc(v)}" y2="${sc(v)}" stroke="#DCE6EC"/>`; });
  g += `<rect x="${x0+W*2}" y="18" width="${W*4}" height="${y0-18}" fill="#E8F1F6"/><text x="${x0+W*4}" y="31" text-anchor="middle" fill="#4A6273" font-size="11" font-family="IBM Plex Mono, monospace" letter-spacing="1.5">KHARIF</text>`;
  g += `<rect x="${x0+W*6}" y="18" width="${W*5}" height="${y0-18}" fill="#EEF4F7"/><text x="${x0+W*8.5}" y="31" text-anchor="middle" fill="#4A6273" font-size="11" font-family="IBM Plex Mono, monospace" letter-spacing="1.5">RABI</text>`;
  D.forEach((v,i)=>{ const x=x0+W*i+W*.2; g+=`<rect class="bar" style="animation-delay:${i*55}ms" x="${x}" y="${sc(v)}" width="${W*.6}" height="${y0-sc(v)}" fill="#9FC0D3" rx="1.5"/>`; });
  // gap shading where stock > demand after peaks (Sep, Jan-Mar)
  const pts = S.map((v,i)=>[x0+W*i+W/2, sc(v)]);
  let area = `M${pts[8][0]},${sc(D[8])}`;
  for(let i=8;i<12;i++) area += ` L${pts[i][0]},${pts[i][1]}`;
  for(let i=11;i>=8;i--) area += ` L${pts[i][0]},${sc(D[i])}`;
  g += `<path class="gap" d="${area} Z" fill="rgba(253,150,75,.22)"/>`;
  g += `<polyline class="stock" pathLength="1" points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#FD964B" stroke-width="2.5" stroke-linejoin="round"/>`;
  pts.forEach((p,i)=>{ g+=`<circle class="pt" style="animation-delay:${900+i*70}ms" cx="${p[0]}" cy="${p[1]}" r="3" fill="#FD964B"/>`; });
  g += `<g class="gaplab"><text x="${pts[10][0]}" y="${sc(60)}" text-anchor="middle" fill="#A9520F" font-weight="600" font-size="11.5" font-family="Manrope, sans-serif">Stock that missed</text><text x="${pts[10][0]}" y="${sc(60)+14}" text-anchor="middle" fill="#A9520F" font-weight="600" font-size="11.5" font-family="Manrope, sans-serif">its season</text></g>`;
  M.forEach((m,i)=>{ g+=`<text x="${x0+W*i+W/2}" y="${y0+18}" text-anchor="middle" fill="#4A6273" font-size="10.5" font-family="IBM Plex Mono, monospace">${m}</text>`; });
  g += `<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="#9FB3C0"/>`;
  g += `<text x="${x0}" y="${y0+40}" fill="#4A6273" font-size="10.5" font-family="IBM Plex Mono, monospace">Index, peak demand = 100</text>`;
  svg.innerHTML = g;
}
const cr = v => v < 1 ? "₹" + Math.max(1,Math.round(v*100)) + " lakh" : "₹" + (v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString("en-IN")) + " Cr";
const pc = v => Math.round(v) + "%";
const LEVERS = [
 {id:"wc", name:"Stock that won't sell", title:"Money stuck in old stock",
  fields:[["days","How many days of stock you hold",60,240,5,130," days","Roughly, how long your stock would last at normal sales"],["aged","Share of stock older than six months",3,35,1,15,"%","We usually find 8–20%"]],
  calc:(R,v)=>{const inv=R*0.65*v.days/365, aged=inv*v.aged/100; return [["Stock on hand",cr(inv)],["Of which older than six months",cr(aged)],["What holding it costs you every year",cr(aged*0.12)+" / yr"],["Cash back if you halve old stock*",cr(aged*0.5),1]];},
  assume:"Assumes cost of goods at 65% of revenue and a carrying cost of 12% a year (interest, storage, handling and shelf-life loss)."},
 {id:"fa", name:"Plans that keep changing", title:"A better plan means less spare stock",
  fields:[["cur","How often the plan is right today",25,75,1,45,"%","Checked per product, per depot, per month. Most companies are at 35–55%"],["tgt","Where you'd like it to be",40,85,1,65,"%","15–25 points better over two seasons is realistic"]],
  calc:(R,v)=>{const t=Math.max(v.tgt,v.cur), red=1-(100-t)/(100-v.cur), ss=R*0.65*120/365*0.35; return [["Spare stock you keep \"just in case\"",cr(ss)],["How much of it you no longer need*",pc(red*100)],["Sales you stop losing to stock-outs*",cr(R*0.03*red)+" / yr"],["Cash released*",cr(ss*red),1]];},
  assume:"Assumes inventory of 120 days of cost of goods (65% of revenue), a third of it safety stock, and stock-outs costing about 3% of revenue. Safety stock falls in line with forecast error."},
 {id:"fr", name:"Orders we couldn't supply", title:"Orders your distributors didn't get",
  fields:[["cur","Orders supplied in full and on time",60,97,1,82,"%","Out of every 100 distributor order lines"],["tgt","Where you'd like it to be",80,99,1,95,"%","Well-run companies manage 95 or more, even in season"]],
  calc:(R,v)=>{const t=Math.max(v.tgt,v.cur), demand=R/(v.cur/100), gap=demand*(t-v.cur)/100, rec=gap*0.4; return [["Distributor demand left unfilled today",cr(demand-R)+" / yr"],["Unfilled demand closed at target",cr(gap)+" / yr"],["Sales recovered*",cr(rec)+" / yr"],["Added contribution*",cr(rec*0.25)+" / yr",1]];},
  assume:"Assumes 60% of unfilled orders are lost to competitors or switched to another product anyway, so 40% can be recovered. Contribution margin of 25%."},
 {id:"sku", name:"Too many pack sizes", title:"What the slow-moving packs really cost",
  fields:[["n","Products you sell, counting each pack size",100,2000,25,600,"","Every product and pack-size combination"],["tail","Share that brings in only the last 5% of sales",10,60,1,40,"%","Usually 30–50% of the range"]],
  calc:(R,v)=>{const tailN=Math.round(v.n*v.tail/100), cut=Math.round(tailN*0.5), inv=R*0.65*120/365; return [["Slow-moving packs",tailN.toLocaleString("en-IN")],["Packs that could be dropped or merged*",cut.toLocaleString("en-IN")],["Revenue at risk*",cr(R*0.05*0.5*0.5)+" / yr"],["Running cost saved*",cr(cut*0.03)+" / yr"],["Stock released*",cr(inv*0.15*0.5),1]];},
  assume:"Assumes half the tail SKUs are dropped or merged into other packs, each costing about ₹3 lakh a year in changeovers, packaging stock, labels and planning. Tail SKUs hold about 15% of inventory. Half of tail revenue is kept as customers switch to other packs."},
 {id:"mfg", name:"Plant running cost", title:"Plant cost you can take out",
  fields:[["conv","Plant running cost as a share of sales",4,16,0.5,9,"%","Labour, power, utilities, consumables and plant overheads"],["imp","Improvement you're aiming for",3,20,1,10,"%","8–15% is typical"]],
  calc:(R,v)=>{const c=R*v.conv/100, s=c*v.imp/100; return [["Plant running cost today",cr(c)+" / yr"],["Extra capacity from the same lines*",pc(v.imp*1.2)],["Three-year saving*",cr(s*3)],["Annual saving*",cr(s)+" / yr",1]];},
  assume:"Savings come from shorter changeovers, better yields, campaign planning and lower utility use. Capacity freed assumes about 1.2 points of capacity for every point of cost saved."}
];
let curLever = "wc";
function bindCalc(){
  const r=document.getElementById("cRev"); if(!r) return;
  const tabs=[...document.querySelectorAll(".calc-tabs button")];
  const L = () => LEVERS.find(l=>l.id===curLever);
  const upd = () => {
    const l=L(), R=+r.value, v={};
    document.getElementById("oRev").textContent = "₹" + R.toLocaleString("en-IN") + " Cr";
    l.fields.forEach(f=>{ const el=document.getElementById("cf-"+f[0]); v[f[0]]=+el.value; document.getElementById("o-"+f[0]).textContent = (+el.value).toLocaleString("en-IN") + f[6]; });
    document.getElementById("calcTitle").textContent = l.title;
    document.querySelectorAll(".calc input[type=range]").forEach(el=>el.style.setProperty("--p", ((el.value-el.min)/(el.max-el.min)*100)+"%"));
    document.getElementById("calcRows").innerHTML = l.calc(R,v).map(x=>`<div class="row${x[2]?" hl":""}"><span>${x[0]}</span><b>${x[1]}</b></div>`).join("");
    document.getElementById("calcAssume").textContent = l.assume;
    const hl=document.querySelector("#calcRows .row.hl"); if(hl){ hl.classList.remove("flash"); void hl.offsetWidth; hl.classList.add("flash"); }
  };
  const build = () => {
    const l=L();
    document.getElementById("calcFields").innerHTML = l.fields.map(f=>`<div class="field"><label for="cf-${f[0]}">${f[1]} <output id="o-${f[0]}"></output></label><input id="cf-${f[0]}" type="range" min="${f[2]}" max="${f[3]}" step="${f[4]}" value="${f[5]}"><p class="hint">${f[7]}</p></div>`).join("");
    l.fields.forEach(f=>document.getElementById("cf-"+f[0]).addEventListener("input",upd));
    tabs.forEach(b=>b.setAttribute("aria-selected", b.dataset.l===curLever));
    upd();
  };
  tabs.forEach(b=>b.addEventListener("click",()=>{ curLever=b.dataset.l; build(); try{ b.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}); }catch(e){} }));
  r.addEventListener("input",upd); build();
}

/* ---------- SERVICES ---------- */
function services(){
  const groups = PILLARS.map(p=>`<div class="svc-group"><div><p class="eyebrow">Pillar</p><h2 style="margin-top:8px">${p.name}</h2><p class="g-desc">${p.desc}</p></div>
    <div class="svc-list">${SERVICES.filter(s=>s.pillar===p.id).map(s=>`<a class="svc-row" href="#svc-${s.id}"><div><h3>${s.plain}${s.isNew?'<span class="new-pill">New</span>':""}</h3><p class="tech">${s.name}</p><p>${s.tagline}</p></div><span class="arrow" aria-hidden="true">→</span></a>`).join("")}</div></div>`).join("");
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Services</span>`, "Services", "What we fix, in plain words.",
    "Each service starts from a problem you'd recognise on the floor. What we do first depends on what the data shows, not on what we'd like to sell.")
  + `<section><div class="wrap">${groups}</div></section>
  <section class="band-tint"><div class="wrap"><div class="sec-head" style="margin-bottom:24px"><p class="eyebrow">For existing clients</p><h2>When clients ask us to go further</h2>
  <p class="lede">Once we know a business well, clients often ask us to help with what comes next. We offer these only to companies we have already worked with.</p></div>
  <div class="principles">
   <div><h3>Capital projects</h3><p>Project management on warehouse and plant capex, or turnkey delivery through vetted construction partners.</p></div>
   <div><h3>Toll manufacturing partners</h3><p>Finding and qualifying toll manufacturers for peak capacity or new chemistry.</p></div>
   <div><h3>Export market access</h3><p>Partner networks in Southeast Asia and Africa for Indian manufacturers selling abroad.</p></div>
   <div><h3>India market entry</h3><p>Distribution partners in India for overseas companies entering the market.</p></div>
  </div></div></section>` + ctaBand("Not sure where to start? Tell us what you're seeing.");
}
function serviceDetail(id){
  const s = svc(id); if(!s) return notFound();
  const i = SERVICES.indexOf(s), prev = SERVICES[(i+SERVICES.length-1)%SERVICES.length], next = SERVICES[(i+1)%SERVICES.length];
  const pil = PILLARS.find(p=>p.id===s.pillar);
  const rel = s.cases.map(cs).filter(Boolean);
  return pageHead(`<a href="#home">Home</a><span>/</span><a href="#services">Services</a><span>/</span><span>${s.plain}</span>`, s.name, s.plain, s.tagline)
  + `<div class="img-band">${photo(SVC_IMG[s.id],"wide")}</div><section><div class="wrap detail"><main>
    <div><h2>The problem</h2><div class="prose">${s.problem.map(p=>`<p>${p}</p>`).join("")}</div></div>
    <div><h2>Signs you need this</h2><ul class="signs">${s.signs.map(x=>`<li>${x}</li>`).join("")}</ul></div>
    <div><h2>How we work</h2><ol class="method">${s.method.map(m=>`<li><h4>${m[0]}</h4><p>${m[1]}</p></li>`).join("")}</ol></div>
    <div><h2>What to expect*</h2><div class="outcomes">${s.outcomes.map(o=>`<div><b>${o[0]}</b><span>${o[1]}</span></div>`).join("")}</div>
      <p class="fine" style="font-family:var(--sans)">${FOOTNOTE}</p></div>
    ${rel.length?`<div><h2>Related work</h2><div class="cases" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${rel.map(caseCard).join("")}</div></div>`:""}
    <nav class="pager" aria-label="More services"><a href="#svc-${prev.id}"><span>← Previous</span><b>${prev.plain}</b></a><a class="next" href="#svc-${next.id}"><span>Next →</span><b>${next.plain}</b></a></nav>
  </main>
  <aside class="side">
    <div class="side-box"><h4>At a glance</h4><div class="kv"><div><span>Duration</span>${s.duration}</div><div><span>Led by</span>${s.lead}</div><div><span>Pillar</span>${pil.name}</div></div></div>
    <div class="side-box"><h4>What you get</h4><ul>${s.deliverables.map(d=>`<li>${d}</li>`).join("")}</ul></div>
    <div class="side-cta"><h3 style="font-size:24px">Start small</h3><p>A workshop, a sprint or a fixed-fee diagnostic on your own data.</p><a class="btn btn-accent" href="#contact">Talk to us</a></div>
  </aside></div></section>`;
}

/* ---------- APPROACH ---------- */
const GRACE = [
 {k:"G", name:"Ground", phase:"Audit", time:"1–2 weeks",
  what:"We learn the business before we touch the data: its crops, seasons, channels, plants and people.",
  acts:["Kick-off with the leadership team","Interviews with heads of Sales, Supply Chain, Manufacturing and Finance","Data request under NDA","Site visit plan agreed"],
  get:["Engagement charter","Data request and site plan","Initial hypotheses"]},
 {k:"R", name:"Reveal", phase:"Audit", time:"3–6 weeks",
  what:"We pull the data and walk the floor to find what the reports don't show, then size every finding in rupees.",
  acts:["Site visits to head office, plants and key depots","ERP extracts: sales, stock, forecasts, receivables","Process walkthroughs with the people who run them","Hypotheses tested against the data"],
  get:["Findings report","Management presentation","Current-state process documents"]},
 {k:"A", name:"Analyse", phase:"Solution", time:"3–4 weeks",
  what:"We go deep on root causes and test design options against your own numbers.",
  acts:["Root-cause deep dives on the largest findings","Option models for network, inventory and planning","Target KPIs agreed with leadership"],
  get:["Option evaluation","Target KPIs and baselines"]},
 {k:"C", name:"Crystallise", phase:"Solution", time:"5–8 weeks",
  what:"We turn the chosen options into a design, a business case and a plan the board can sign off.",
  acts:["Detailed process and organisation design","Tools and dashboards specified or built","Business case and implementation roadmap"],
  get:["Solution blueprint","Business case","Implementation roadmap","Board presentation"]},
 {k:"E", name:"Execute & Exit", phase:"Implement", time:"3–9 months",
  what:"We roll out with your teams, site by site, run the first live cycles together, then hand over.",
  acts:["Pilot at one site or product family","Rollout across sites and entities","Training and coaching of client teams","Formal handover of ownership"],
  get:["Processes running live","Trained teams","Handover pack"]},
 {k:"S", name:"Sustain", phase:"Sustain", time:"12 months+",
  what:"We stay close enough to catch slippage early, so results hold season after season.",
  acts:["Monthly governance and KPI reviews","Quarterly operations health checks","Pre-season readiness reviews for Kharif and Rabi"],
  get:["Monthly KPI review","Early-warning flags","Season readiness report"]}
];
let curG = "G";
function graceHTML(){
  return `<div class="grace" role="tablist" aria-label="GRACE steps">${GRACE.map(g=>`<button type="button" role="tab" id="g-${g.k}" data-g="${g.k}" aria-selected="${g.k===curG}" aria-controls="gracePanel"><b>${g.k}</b><span class="g-name">${g.name}</span><span class="g-time">${g.time}*</span><span class="g-ph">${g.phase}</span></button>`).join("")}</div>
  <div class="grace-panel" id="gracePanel" role="tabpanel"></div>
  <p class="fine" style="font-family:var(--sans)">${TIME_NOTE}</p>`;
}
function bindGrace(){
  const panel=document.getElementById("gracePanel"); if(!panel) return;
  const show = k => {
    curG=k; const g=GRACE.find(x=>x.k===k);
    document.querySelectorAll(".grace button").forEach(b=>b.setAttribute("aria-selected", b.dataset.g===k));
    panel.innerHTML = `<div class="gp-head"><div><p class="eyebrow">${g.phase} phase</p><h3>${g.k} · ${g.name}</h3></div><div class="gp-time"><span>Typical duration</span><b>${g.time}*</b></div></div>
      <p class="lede" style="margin-top:12px">${g.what}</p>
      <div class="gp-cols"><div><h4>What happens</h4><ul>${g.acts.map(a=>`<li>${a}</li>`).join("")}</ul></div><div><h4>What you receive</h4><ul>${g.get.map(a=>`<li>${a}</li>`).join("")}</ul></div></div>`;
  };
  document.querySelectorAll(".grace button").forEach(b=>b.addEventListener("click",()=>{ show(b.dataset.g); if(window.innerWidth<700){ try{ panel.scrollIntoView({block:"nearest",behavior:"smooth"}); }catch(e){} } }));
  show(curG);
}
function approach(){
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Approach</span>`, "How we work", "Start small. Look at the data. Fix it together.",
    "Begin with one workshop or a short sprint. Every bigger phase has a fixed scope and a decision point. You never commit to more than you've seen pay off.")
  + `<section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Easy ways to start</p><h2>Four small first steps</h2></div>${offersHTML()}</div></section>
  <section><div class="wrap"><div class="sec-head"><p class="eyebrow">The full engagement</p><h2>Four phases, each earned by the last</h2></div>${stepsHTML(true)}
  <div class="split" style="margin-top:56px">${photo("team","sq")}<div class="sec-head" style="margin:0"><p class="eyebrow">On site, with your team</p><h2>We work in your plants, depots and planning rooms.</h2><p class="lede">Findings come from your ERP data and from walking the floor, not from a template. Partners lead every site visit and every steering meeting.</p></div></div></div></section>
  <section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Our method</p><h2>GRACE: how the work gets done inside each phase</h2>
  <p class="lede">A written method, so every engagement meets the same standard. Select a step to see what happens, what you get and how long it takes.</p></div>
  ${graceHTML()}</div></section>
  <section><div class="wrap"><div class="sec-head"><p class="eyebrow">Commercials</p><h2>How we price</h2><p class="lede">Fixed fee where the scope is fixed. Stop any month where it isn't. Tied to results where they can be measured.</p></div>
  <div class="table-wrap"><table><thead><tr><th>Phase</th><th>What you receive</th><th>Typical duration*</th><th>How it's priced</th></tr></thead><tbody>
  <tr><td><b>Audit</b></td><td>Findings report, management presentation, current-state process documents</td><td>4–8 weeks</td><td>Fixed fee</td></tr>
  <tr><td><b>Solution</b></td><td>Process design, tools, organisation changes and business case</td><td>8–12 weeks</td><td>Fixed price, paid 30/40/30 against milestones</td></tr>
  <tr><td><b>Implement</b></td><td>Rollout with your teams, site by site</td><td>3–9 months</td><td>Monthly retainer you can stop at any time</td></tr>
  <tr><td><b>Sustain</b></td><td>Governance reviews, KPI tracking, early warnings</td><td>12 months+</td><td>Monthly retainer, with an optional success fee on working capital released</td></tr>
  </tbody></table></div><p class="swipe-hint">Swipe the table sideways to see all columns →</p><p class="fine" style="font-family:var(--sans)">${TIME_NOTE}</p></div></section>
  <section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Principles</p><h2>What you can hold us to</h2></div>
  <div class="principles">
   <div><h3>Numbers, not opinions</h3><p>Every finding is tested against your own data and sized in rupees. Interviews point us to where to look. They are never the evidence.</p></div>
   <div><h3>We find what you can't see</h3><p>You already know the visible problems. We're paid to find the rest.</p></div>
   <div><h3>Gaps stated plainly</h3><p>Where data doesn't reconcile, the report says so.</p></div>
   <div><h3>No menu</h3><p>We start with a diagnostic and recommend only what the findings support.</p></div>
   <div><h3>Specialists on call</h3><p>Warehousing, infrastructure and analytics partners join when the work needs them. You don't pay for a standing team.</p></div>
   <div><h3>Built for your team to run</h3><p>Everything we design is written down so your team can run it without us.</p></div>
  </div></div></section>` + ctaBand("See what we'd find in your business.");
}

/* ---------- WORK ---------- */
function work(){
  const real = CASES.filter(c=>!c.scenario), sc = CASES.filter(c=>c.scenario);
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Work</span>`, "Work", "Our work",
    "How engagements play out for agrochemical companies of ₹500–2,000 Cr, drawn from our work in this range and our partners' years in multinationals. Client names and figures stay confidential.")
  + `${real.length?`<section><div class="wrap">
    <div class="sec-head"><p class="eyebrow">From our engagements</p><h2>Recent client work</h2></div>
    <div class="cases">${real.map(caseCard).join("")}</div>
  </div></section>`:""}
  <section class="band-tint"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Engagement scenarios</p><h2>How engagements play out for companies like yours</h2>
    <p class="lede">Typical situations for each service line, the work involved, and the range of outcomes such programmes deliver. These are not client results.</p></div>
    <div class="cases">${sc.map(caseCard).join("")}</div>
    <p class="fine" style="font-family:var(--sans)">${FOOTNOTE}</p>
  </div></section>` + ctaBand("Seeing the same patterns? Let's size them.");
}
function bindWork(){}
function caseDetail(id){
  const c = cs(id); if(!c) return notFound();
  const i = CASES.indexOf(c), prev = CASES[(i+CASES.length-1)%CASES.length], next = CASES[(i+1)%CASES.length];
  const S = !!c.scenario;
  return pageHead(`<a href="#home">Home</a><span>/</span><a href="#work">Work</a><span>/</span><span>${S?"Scenario":"Client work"}</span>`, c.kicker.split(" · ")[0], c.title, c.client)
  + `<div class="img-band">${photo(CASE_IMG[c.id],"wide")}</div><section><div class="wrap detail"><main>
    ${c.status?`<p class="num" style="font-size:13px;color:var(--ink-2)">${c.status}</p>`:""}
    <div><h2>${S?"Typical outcomes*":"Where it stands"}</h2><div class="result-grid">${c.results.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div>${S?`<p class="fine" style="font-family:var(--sans)">${FOOTNOTE}</p>`:""}</div>
    <div><h2>${S?"The typical situation":"The challenge"}</h2><div class="prose">${c.challenge.map(p=>`<p>${p}</p>`).join("")}</div></div>
    <div><h2>${S?"What we do":"What we did"}</h2><ol class="method">${c.did.map(m=>`<li><h4>${m[0]}</h4><p>${m[1]}</p></li>`).join("")}</ol></div>
    ${c.findings?`<div><h2>What the data showed</h2><div class="findings">${c.findings.map(f=>`<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join("")}</div></div>`:""}
    ${c.note?`<p class="fine" style="font-family:var(--sans)">${c.note}</p>`:""}
    <nav class="pager" aria-label="More work"><a href="#case-${prev.id}"><span>← Previous</span><b>${prev.title}</b></a><a class="next" href="#case-${next.id}"><span>Next →</span><b>${next.title}</b></a></nav>
  </main>
  <aside class="side">
    <div class="side-box"><h4>Services involved</h4><ul>${c.services.map(s=>`<li><a href="#svc-${s}">${svc(s).plain}</a></li>`).join("")}</ul></div>
    <div class="side-cta"><h3 style="font-size:24px">Seeing the same patterns?</h3><p>A diagnostic shows whether they're costing you, and how much.</p><a class="btn btn-accent" href="#contact">Talk to us</a></div>
  </aside></div></section>`;
}

/* ---------- TEAM ---------- */
function team(){
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Team</span>`, "Team", "We've sat in the chair you're sitting in.",
    "Our partners ran supply chains, plants and sales teams in crop protection. They do the work themselves. It is not handed to juniors.")
  + `<section><div class="wrap">${teamHTML(false)}</div></section>
  <section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Specialist network</p><h2>More capacity when the work needs it</h2>
  <p class="lede">Vetted specialists join for specific work: analytics, warehouse design and racking, construction and project management, finance. Each works under a GreyArc partner, to our method. You pay only when you use them.</p></div></div></section>`
  + ctaBand("Talk to a partner, not a sales team.", "You don't need to be the decision-maker to write to us. Many conversations start with a planner or depot manager tired of the same problem.");
}

/* ---------- INSIGHTS ---------- */
const SIGNS10 = ["Nobody can say, without checking, how much stock is older than six months.","Full physical counts happen once a year.","Stock moves between depots on a phone call, with the paperwork done later.","The batch closest to expiry isn't always the one that goes out first.","Returns sit in a corner waiting for someone to decide.","The depot reports to Sales, and Sales is measured on what gets dispatched.","Damaged or re-labelled packs aren't tracked separately.","System stock and shelf stock differ, and nobody owns the difference.","The same product is short in one state and piling up in the next.","Write-offs are only discussed at year-end."];
const GLOSS = [["S&OP","Sales and operations planning. One monthly meeting where Sales, the plant, purchase and Finance agree a single plan."],["Forecast accuracy","How close the plan was to what actually sold. Measured per product, per depot, per month, it's usually lower than the report says."],["FEFO","First expiring, first out. The batch closest to its expiry date goes out first."],["DSO","Days sales outstanding. On average, how many days it takes distributors to pay you."],["SKU","One product in one pack size. A 250 ml and a 1 litre bottle of the same product are two SKUs."],["Mother and feeder depots","A few large depots that hold stock and refill smaller ones near the market."],["Toll manufacturing","Paying another company's plant to make your product for you."],["MRP","The planning feature in an ERP like SAP that works out what to make and buy, and when."]];
function insights(){
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Field guides</span>`, "Field guides", "Practical guides for people who run the work",
    "Checklists and short notes from our work in plants and depots. For anyone in the industry, from the depot floor to the boardroom.")
  + `<section><div class="wrap"><div class="sec-head"><p class="eyebrow">Free checklist</p><h2>10 signs your depot is hiding expired stock</h2>
    <p class="lede">If three or more of these are true where you work, there's almost certainly old stock that hasn't been counted yet.</p></div>
    <div class="article" style="grid-template-columns:240px 1fr">${photo("forklift")}<div><ol class="check">${SIGNS10.map(x=>`<li>${x}</li>`).join("")}</ol>
    <p style="margin-top:18px"><a class="btn btn-line" href="mailto:${OFFICE.email}?subject=Depot%20checklist">Ask for the printable version →</a></p></div></div></div></section>
  <section class="band-tint"><div class="wrap"><div class="sec-head"><p class="eyebrow">Notes from the field</p><h2>Short reads</h2></div><div class="articles">${ARTICLES.map(a=>`<article class="article" id="art-${a.id}">${photo(ART_IMG[a.id])}<div><p class="meta">${a.date} · ${a.read} read</p><h3>${a.title}</h3><p>${a.sum}</p>
    <details><summary>Read the article</summary><div class="prose">${a.body.map(p=>`<p>${p}</p>`).join("")}</div></details></div></article>`).join("")}</div></div></section>
  <section><div class="wrap"><div class="sec-head"><p class="eyebrow">Plain English</p><h2>Words we use, explained</h2><p class="lede">Consulting is full of jargon. Here's what we mean when we use it.</p></div>
    <dl class="gloss">${GLOSS.map(g=>`<div><dt>${g[0]}</dt><dd>${g[1]}</dd></div>`).join("")}</dl></div></section>`
  + ctaBand("Seeing these problems where you work?");
}

/* ---------- CONTACT ---------- */
const OFFICE = {
  lines:["6th Floor, WeWork Zenia","Hiranandani Business Park, Hiranandani Estate","Thane West, Maharashtra 400607"],
  short:"6th Floor, WeWork Zenia, Thane",
  map:"https://www.google.com/maps/search/?api=1&query=WeWork+Zenia+Hiranandani+Business+Park+Thane+West",
  phone:"+91 83569 14504", tel:"+918356914504", email:"info@greyarc.co",
  photo:"" /* paste an image URL or data: URI of the office here when ready */
};
function copyBtn(id, text){ return `<button class="copy" type="button" data-copy="${text}" data-target="${id}">Copy</button>`; }
function officeFigure(){
  return `<div class="portrait office ${OFFICE.photo?"has-photo":""}" id="pt-office"><span class="ini" aria-hidden="true" style="font-size:28px">WeWork Zenia · 6th Floor</span>${OFFICE.photo?`<img src="${OFFICE.photo}" alt="GreyArc office at WeWork Zenia, Thane">`:""}</div>`;
}
function contact(){
  const areas = ["Plans keep changing","Old stock piling up","Orders we can't supply","Too many depots","Too many pack sizes","Plant cost","Raw material supply","SAP / ERP","Distributors not paying","Investor or IPO readiness","A workshop for my team","Not sure yet"];
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Contact</span>`, "Contact", "Talk to us",
    "Tell us what's going on, in your own words. A partner replies within two working days.")
  + `<section><div class="wrap contact">
    <div class="contact-facts">
      <div><span>Email</span><b id="c-mail">${OFFICE.email}</b>${copyBtn("c-mail",OFFICE.email)}</div>
      <div><span>Phone</span><a class="tel" href="tel:${OFFICE.tel}"><b id="c-tel">${OFFICE.phone}</b></a>${copyBtn("c-tel",OFFICE.phone)}</div>
      <div><span>Office</span><b style="user-select:text">${OFFICE.lines.join("<br>")}</b><p style="margin-top:6px"><a class="maplink" href="${OFFICE.map}" target="_blank" rel="noopener">Open in Google Maps →</a></p></div>
      ${officeFigure()}
      <div><span>What happens next</span>
        <ol class="method" style="margin-top:6px">
          <li><h4>A 45-minute call with a partner</h4><p>We hear what's going on and tell you honestly whether we can help.</p></li>
          <li><h4>A short data request</h4><p>Twelve months of sales, stock and forecast data, under NDA.</p></li>
          <li><h4>A simple proposal</h4><p>A workshop, a sprint or a diagnostic. Scope, timeline and cost on one page.</p></li>
        </ol></div>
    </div>
    <div id="formWrap">
    <form class="cf" id="cf" novalidate>
      <div class="two"><label for="fName">Name<input id="fName" required autocomplete="name"></label><label for="fRole">Role<input id="fRole" placeholder="Depot in-charge, planner, plant head…" autocomplete="organization-title"></label></div>
      <div class="two"><label for="fCo">Company<input id="fCo" required autocomplete="organization"></label>
      <label for="fRev">Annual revenue<select id="fRev"><option value="">Choose a range</option><option>Under ₹500 Cr</option><option>₹500–1,000 Cr</option><option>₹1,000–2,000 Cr</option><option>Above ₹2,000 Cr</option></select></label></div>
      <div class="two"><label for="fMail">Work email<input id="fMail" type="email" required autocomplete="email"></label><label for="fPhone">Phone<input id="fPhone" type="tel" required autocomplete="tel" placeholder="+91"></label></div>
      <div class="two"><label for="fType">Your business<select id="fType"><option value="">Choose one</option><option>Manufacturer or formulator</option><option>Marketer or brand owner</option><option>Distributor or trader</option><option>Exporter</option><option>Investor or PE fund</option><option>Other</option></select></label>
      <label for="fWhen">When do you want to start?<select id="fWhen"><option value="">Choose one</option><option>Before the coming season</option><option>In the next three months</option><option>Later this year</option><option>Just exploring</option></select></label></div>
      <fieldset style="border:0;padding:0;margin:0"><legend style="font-size:13.5px;font-weight:600;margin-bottom:8px;color:var(--blue-ink)">What are you seeing?</legend>
        <div class="chips">${areas.map((a,i)=>`<label for="fa${i}"><input type="checkbox" id="fa${i}" value="${a}">${a}</label>`).join("")}</div></fieldset>
      <label for="fMsg">Anything else we should know?<textarea id="fMsg" placeholder="For example: we had to write off old stock again after this Kharif, and nobody saw it coming."></textarea></label>
      <p id="fErr" style="color:#B42318;font-size:14px" hidden>Add your name, company, phone and a valid work email.</p>
      <button class="btn btn-accent" type="submit" style="justify-self:start">Send</button>
    </form></div>
  </div></section>`;
}
function bindCopy(){
  document.querySelectorAll("button.copy").forEach(cb=>cb.addEventListener("click",()=>{
    navigator.clipboard.writeText(cb.dataset.copy).then(()=>{cb.textContent="Copied"}).catch(()=>{
      const el=document.getElementById(cb.dataset.target); if(!el) return; const r=document.createRange(); r.selectNodeContents(el); const s=getSelection(); s.removeAllRanges(); s.addRange(r); cb.textContent="Selected";});
  }));
}
function bindContact(){
  const f=document.getElementById("cf"); if(!f || f.dataset.bound) return; f.dataset.bound="1";
  f.addEventListener("submit",async e=>{
    e.preventDefault();
    const ok = f.fName.value.trim() && f.fCo.value.trim() && f.fPhone.value.trim() && /\S+@\S+\.\S+/.test(f.fMail.value);
    const err=document.getElementById("fErr"); err.textContent="Add your name, company, phone and a valid work email."; err.hidden = !!ok; if(!ok) return;
    const areas=[...f.querySelectorAll(".chips input:checked")].map(x=>x.value);
    const lines=[];
    if(f.fRole.value.trim()) lines.push("Role: "+f.fRole.value.trim());
    if(f.fRev.value) lines.push("Annual revenue: "+f.fRev.value);
    if(f.fType && f.fType.value) lines.push("Business: "+f.fType.value);
    if(f.fWhen && f.fWhen.value) lines.push("Wants to start: "+f.fWhen.value);
    if(!lines.length) lines.push("Enquiry from the website");
    if(areas.length) lines.push("What they're seeing: "+areas.join(", "));
    if(f.fMsg.value.trim()) lines.push("", f.fMsg.value.trim());
    const data={name:f.fName.value.trim(), email:f.fMail.value.trim(), company:f.fCo.value.trim(), phone:f.fPhone.value.trim(), message:lines.join("\n")};
    const btn=f.querySelector("button[type=submit]"); btn.disabled=true; btn.textContent="Sending…";
    try{
      const res=await fetch("/api/contacts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(!res.ok) throw new Error("save failed");
      fetch("https://formsubmit.co/ajax/info@greyarc.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}).catch(()=>{});
      try{ if(window.gtag) window.gtag("event","generate_lead",{form:"contact"}); }catch(_){}
      document.getElementById("formWrap").innerHTML = `<div class="sent"><h3 style="font-size:28px;margin-bottom:8px">Thank you, ${esc(data.name.split(" ")[0])}. Your enquiry is with our partners.</h3><p>One of us will reply within two working days. If it's urgent, call us on ${OFFICE.phone}.</p></div>`;
    }catch(_){
      btn.disabled=false; btn.textContent="Send";
      err.textContent=`That didn't go through. Please try again, or write to ${OFFICE.email}.`; err.hidden=false;
    }
  });
}
function bindApply(){
  document.querySelectorAll("a[data-role]").forEach(a=>{ if(a.dataset.b) return; a.dataset.b="1"; a.addEventListener("click",()=>{ const s=document.getElementById("jRole"); if(s) s.value=a.dataset.role; }); });
  const f=document.getElementById("jf"); if(!f || f.dataset.bound) return; f.dataset.bound="1";
  f.addEventListener("submit",async e=>{
    e.preventDefault();
    const g=id=>document.getElementById(id).value.trim();
    const ok = g("jName") && /\S+@\S+\.\S+/.test(g("jMail")) && g("jPhone") && g("jMsg");
    const err=document.getElementById("jErr"); err.textContent="Add your name, a valid email, a phone number and a few lines about yourself."; err.hidden = !!ok; if(!ok) return;
    const lines=["Careers application: "+g("jRole")]; if(g("jLink")) lines.push("Profile or CV: "+g("jLink")); lines.push("", g("jMsg"));
    const data={name:g("jName"), email:g("jMail"), phone:g("jPhone"), company:"Careers: "+g("jRole"), message:lines.join("\n")};
    const btn=f.querySelector("button[type=submit]"); btn.disabled=true; btn.textContent="Sending…";
    try{
      const res=await fetch("/api/contacts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(!res.ok) throw new Error("save failed");
      fetch("https://formsubmit.co/ajax/info@greyarc.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({...data,_subject:"Careers application: "+g("jRole")})}).catch(()=>{});
      try{ if(window.gtag) window.gtag("event","job_application",{role:g("jRole")}); }catch(_){}
      document.getElementById("applyWrap").innerHTML = `<div class="sent"><h3 style="font-size:28px;margin-bottom:8px">Thank you for wanting to join GreyArc, ${esc(data.name.split(" ")[0])}.</h3><p>A partner reads every application personally. If your background fits a role, we'll write to you to set up a conversation.</p></div>`;
    }catch(_){
      btn.disabled=false; btn.textContent="Send application";
      err.textContent=`That didn't go through. Please try again, or email your CV to ${OFFICE.email}.`; err.hidden=false;
    }
  });
}
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

/* ---------- CAREERS ---------- */
const ROLES = [
 {id:"analyst", title:"Analyst, Supply Chain and Data", type:"Full-time", where:"Thane office, with client travel", exp:"0–3 years",
  sum:"Turn ERP extracts into findings that change how clients run their business.",
  doo:["Clean and analyse sales, stock and forecast data from SAP and other ERPs","Build forecast-accuracy, inventory-ageing and network models","Join site visits and help write findings reports and board presentations"],
  bring:["A degree in engineering, statistics, economics or commerce","Strong Excel, plus SQL, Python or KNIME","Curiosity about how plants and depots really work, and willingness to travel"]},
 {id:"chem", title:"Chemical Engineer", type:"Full-time", where:"Thane office, with plant travel", exp:"2–6 years",
  sum:"Improve cost, capacity and yield at formulation and technical plants.",
  doo:["Run OEE, changeover and yield studies at client plants","Build SKU-level cost-to-make models","Support make-vs-toll decisions and qualify toll manufacturers"],
  bring:["B.E. or B.Tech in Chemical Engineering","Experience in agrochemical, specialty chemical or pharma plant operations","Comfort working with shop-floor data and plant teams"]},
 {id:"sme-sc", title:"Subject Matter Expert, Supply Chain", type:"Full-time or consultant", where:"Thane or remote across India", exp:"15+ years",
  sum:"Lead S&OP, inventory and network work for our clients.",
  doo:["Lead diagnostic and design workstreams in planning, inventory, warehousing and logistics","Coach client teams through live S&OP cycles","Review analysis and findings before they reach clients"],
  bring:["15+ years in supply chain roles in agrochemicals, chemicals or pharma","Hands-on S&OP, depot network or warehouse leadership","The confidence to challenge senior client stakeholders with data"]},
 {id:"sme-form", title:"Subject Matter Expert, Formulation", type:"Consultant", where:"Remote across India, with site visits", exp:"15+ years",
  sum:"Bring formulation depth to portfolio, cost and manufacturing work.",
  doo:["Advise on formulation choices for cost, stability and ease of manufacture","Support product rationalisation and pack-size decisions","Guide scale-up and technology transfer to toll manufacturers"],
  bring:["Formulation development experience across EC, SC, WG, WP and similar","A background in crop protection R&D or technical services","Working knowledge of CIB&RC registration requirements"]},
 {id:"sme-qa", title:"Subject Matter Expert, Quality", type:"Full-time or consultant", where:"Thane or remote across India", exp:"12+ years",
  sum:"Build quality systems that hold up in plants, depots and audits.",
  doo:["Assess QA and QC systems at client plants and toll manufacturers","Design batch release, shelf-life and returns-handling processes","Prepare operations for customer, investor and regulatory audits"],
  bring:["12+ years in QA or QC in agrochemicals, chemicals or pharma","Experience with ISO 9001 and GMP-style quality systems","A practical approach to documentation and training"]},
 {id:"sme-erp", title:"Subject Matter Expert, ERP Implementation", type:"Full-time or consultant", where:"Thane or remote across India", exp:"10+ years",
  sum:"Get client ERPs running planning, not just invoicing.",
  doo:["Audit SAP or Dynamics configuration against how the business really runs","Lead MRP, master-data and planning enablement","Represent the client with ERP vendors and implementation partners"],
  bring:["10+ years with SAP (MM, PP, SD, IBP) or Microsoft Dynamics","Implementation experience in process manufacturing","An understanding of seasonal, multi-depot distribution"]}
];
function careers(){
  return pageHead(`<a href="#home">Home</a><span>/</span><span>Careers</span>`, "Careers", "Help fix how Indian agriculture's supply chains run.",
    "A small team of operators and analysts working inside crop protection companies. We hire people who want real problems, real data and partners who have run these operations.")
  + `<section><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Why GreyArc</p><h2>What working here is like</h2></div>
    <div class="principles">
      <div><h3>Learn from people who ran it</h3><p>Our partners led supply chain, manufacturing and marketing at companies like Bayer CropScience. You work alongside them, not three levels below.</p></div>
      <div><h3>Real problems, real data</h3><p>You'll work on client ERP data, in plants and depots, on questions worth crores. No slide factories.</p></div>
      <div><h3>Small team, wide exposure</h3><p>Every engagement covers planning, inventory, manufacturing and people. You see the whole business, early.</p></div>
      <div><h3>Grow with the firm</h3><p>We're building GreyArc now. The people who join early will shape how it works and lead its practices.</p></div>
    </div>
  </div></section>
  <section class="band-tint"><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Two ways to work with us</p><h2>Full-time team and expert network</h2></div>
    <div class="principles">
      <div><h3>Full-time team</h3><p>Based at our office on the 6th Floor of WeWork Zenia, Thane, with regular travel to client head offices, plants and depots across India.</p></div>
      <div><h3>Consultants and associates</h3><p>Experienced specialists who join engagements by project. Work remotely from anywhere in India, with site visits when the work needs them.</p></div>
    </div>
  </div></section>
  <section><div class="wrap">
    <div class="sec-head"><p class="eyebrow">Open roles</p><h2>We're hiring</h2><p class="lede">Select a role to see what you'll do and what you'll bring.</p></div>
    <div class="roles">${ROLES.map(r=>`<details class="role" id="role-${r.id}"><summary><div><h3>${r.title}</h3><p>${r.sum}</p><div class="role-meta"><span>${r.type}</span><span>${r.where}</span><span>${r.exp}</span></div></div><span class="arrow" aria-hidden="true">+</span></summary>
      <div class="role-body"><div><h4>What you'll do</h4><ul>${r.doo.map(x=>`<li>${x}</li>`).join("")}</ul></div><div><h4>What you'll bring</h4><ul>${r.bring.map(x=>`<li>${x}</li>`).join("")}</ul></div>
      <p class="apply"><a class="btn btn-accent" href="#apply" data-role="${r.title}">Apply for this role</a></p></div></details>`).join("")}</div>
  </div></section>
  <section class="band-tint" id="apply"><div class="wrap contact">
    <div class="contact-facts">
      <div><span>Apply</span><h2 style="font-size:clamp(28px,3vw,40px);margin-top:6px">Tell us about yourself.</h2><p style="margin-top:10px;color:var(--ink-2)">Pick a role, or choose an open application if you don't see yours. It takes two minutes.</p></div>
      <div><span>What happens next</span>
        <ol class="method" style="margin-top:6px">
          <li><h4>A partner reads your application</h4><p>Every one, personally.</p></li>
          <li><h4>A conversation</h4><p>If your background fits, we set up a call to talk about the work.</p></li>
          <li><h4>A short case</h4><p>Real-looking data from a crop protection business, and a conversation about what you found.</p></li>
        </ol></div>
    </div>
    <div id="applyWrap">
    <form class="cf" id="jf" novalidate>
      <div class="two"><label for="jName">Full name<input id="jName" required autocomplete="name"></label><label for="jRole">Role<select id="jRole" required>${ROLES.map(r=>`<option>${r.title}</option>`).join("")}<option>Open application</option></select></label></div>
      <div class="two"><label for="jMail">Email<input id="jMail" type="email" required autocomplete="email"></label><label for="jPhone">Phone<input id="jPhone" type="tel" required autocomplete="tel" placeholder="+91"></label></div>
      <label for="jLink">LinkedIn profile or CV link<input id="jLink" type="url" placeholder="https://" autocomplete="url"></label>
      <label for="jMsg">Why GreyArc, in a few lines<textarea id="jMsg" required placeholder="What you've worked on, and what you want to work on next."></textarea></label>
      <p id="jErr" style="color:#B42318;font-size:14px" hidden>Add your name, a valid email, a phone number and a few lines about yourself.</p>
      <button class="btn btn-accent" type="submit" style="justify-self:start">Send application</button>
    </form></div>
  </div></section>`;
}

function notFound(){ return pageHead(`<a href="#home">Home</a>`, "", "Page not found", "That page doesn't exist.") + `<section><div class="wrap"><a class="btn btn-line" href="#home">Back to home</a></div></section>`; }

/* ---------- PLANT-TO-FIELD FLOW ANIMATION ---------- */
function flowSVG(v){
  const B="#0D5578", O="#FD964B", T="#C5DAE6", L="#4A6273", pre=v?"fv":"fh";
  const factory = (x,y)=>`<g transform="translate(${x-34},${y-34})"><rect x="0" y="26" width="68" height="42" rx="3" fill="${B}"/><path d="M0 26 L18 12 L18 26 L36 12 L36 26 L54 12 L54 26 Z" fill="${B}"/><rect x="52" y="-4" width="10" height="30" fill="${B}"/><rect x="10" y="40" width="10" height="10" fill="#fff" opacity=".85"/><rect x="29" y="40" width="10" height="10" fill="#fff" opacity=".85"/><rect x="48" y="50" width="12" height="18" fill="${O}"/><circle class="smoke s1" cx="57" cy="-8" r="5" fill="${T}"/><circle class="smoke s2" cx="57" cy="-8" r="4" fill="${T}"/><circle class="smoke s3" cx="57" cy="-8" r="6" fill="${T}"/></g>`;
  const shed = (x,y,s=1,accent=false)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-30 -6 L0 -26 L30 -6 L30 24 L-30 24 Z" fill="${B}"/><rect x="-12" y="4" width="24" height="20" fill="${accent?O:"#fff"}" opacity="${accent?1:.9}"/><path d="M-12 10 H12 M-12 16 H12" stroke="${B}" stroke-width="1.5" opacity=".5"/></g>`;
  const shop = (x,y)=>`<g transform="translate(${x},${y})"><rect x="-22" y="-6" width="44" height="28" rx="2" fill="#fff" stroke="${B}" stroke-width="3"/><path d="M-26 -6 L-20 -20 L20 -20 L26 -6 Z" fill="${O}"/><rect x="-7" y="6" width="14" height="16" fill="${B}"/></g>`;
  const farm = (x,y)=>{ let rows=""; for(let r=0;r<3;r++){ for(let c=0;c<5;c++){ const px=x-44+c*22, py=y+r*26; rows+=`<g class="sway" style="animation-delay:${(r*5+c)*-0.35}s;transform-origin:${px}px ${py+12}px"><path d="M${px} ${py+12} Q${px-1} ${py} ${px} ${py-8}" stroke="#3E8E5A" stroke-width="2.4" fill="none"/><path d="M${px} ${py+2} Q${px-9} ${py-4} ${px-10} ${py+4}" fill="#5DAA72"/><path d="M${px} ${py-2} Q${px+9} ${py-8} ${px+10} ${py}" fill="#5DAA72"/></g>`; } }
    return `<g><rect x="${x-60}" y="${y-22}" width="120" height="92" rx="10" fill="#EEF5EC"/>${rows}<circle cx="${x+44}" cy="${y-34}" r="11" fill="${O}" class="sun"/><g class="drone"><path d="M${x-40} ${y-44} h26" stroke="${B}" stroke-width="3" stroke-linecap="round"/><circle class="drop d1" cx="${x-30}" cy="${y-38}" r="2" fill="#6BB6D6"/><circle class="drop d2" cx="${x-24}" cy="${y-38}" r="2" fill="#6BB6D6"/></g></g>`; };
  let paths="", dots="";
  const add=(id,d)=>{ paths+=`<path id="${pre}${id}" d="${d}" fill="none" stroke="${T}" stroke-width="2.5" stroke-dasharray="6 7" class="lane"/>`; };
  const dot=(id,delay,col,dur)=>`<circle r="5.5" fill="${col}"><animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite"><mpath href="#${pre}${id}" xlink:href="#${pre}${id}"/></animateMotion></circle>`;
  const cols=[0,1,2];
  let nodes, labels, aged, vb;
  if(!v){
    const fy=[70,150,230];
    add("p0","M130 150 L290 150");
    fy.forEach((y,i)=>add("p1"+i,`M360 150 C 420 150, 440 ${y}, 510 ${y}`));
    fy.forEach((y,i)=>add("p2"+i,`M580 ${y} L730 ${y}`));
    fy.forEach((y,i)=>add("p3"+i,`M800 ${y} C 860 ${y}, 880 150, 930 150`));
    nodes = `<g class="nd nd-0">${factory(95,150)}</g><g class="nd nd-1">${shed(325,150,1.25)}</g><g class="nd nd-2">${fy.map((y,i)=>shed(545,y,.9,i===2)).join("")}</g><g class="nd nd-3">${fy.map(y=>shop(765,y)).join("")}</g><g class="nd nd-4">${farm(1000,140)}</g>`;
    const lab=(x,t)=>`<text x="${x}" y="292" text-anchor="middle" fill="${L}" font-size="12" font-family="IBM Plex Mono, monospace" letter-spacing="1.2">${t}</text>`;
    labels = lab(95,"PLANT")+lab(325,"MOTHER DEPOT")+lab(545,"FEEDER DEPOTS")+lab(765,"DISTRIBUTORS")+lab(1000,"FARMER");
    aged = `<g><circle cx="545" cy="230" r="34" fill="none" stroke="${O}" stroke-width="2.5" class="pulse"/><text x="600" y="266" fill="#A9520F" font-size="12" font-weight="700" font-family="Manrope, sans-serif">Stock that missed its season</text></g>`;
    vb="0 0 1100 305";
  } else {
    const fx=[62,180,298];
    add("p0","M180 92 L180 150");
    fx.forEach((x,i)=>add("p1"+i,`M180 200 C 180 240, ${x} 240, ${x} 272`));
    fx.forEach((x,i)=>add("p2"+i,`M${x} 326 L${x} 388`));
    fx.forEach((x,i)=>add("p3"+i,`M${x} 434 C ${x} 470, 180 470, 180 500`));
    nodes = `<g class="nd nd-0">${factory(180,58)}</g><g class="nd nd-1">${shed(180,178,1.1)}</g><g class="nd nd-2">${fx.map((x,i)=>shed(x,300,.9,i===2)).join("")}</g><g class="nd nd-3">${fx.map(x=>shop(x,412)).join("")}</g><g class="nd nd-4">${farm(180,532)}</g>`;
    const lab=(x,y,t,a="start")=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${L}" font-size="12" font-family="IBM Plex Mono, monospace" letter-spacing="1.2">${t}</text>`;
    labels = lab(232,64,"PLANT")+lab(226,184,"MOTHER DEPOT")+lab(121,350,"FEEDERS","middle")+lab(121,380,"DISTRIBUTORS","middle")+lab(250,560,"FARMER");
    aged = `<g><circle cx="298" cy="300" r="32" fill="none" stroke="${O}" stroke-width="2.5" class="pulse"/><text x="290" y="352" text-anchor="end" fill="#A9520F" font-size="12.5" font-weight="700" font-family="Manrope, sans-serif">Ageing stock</text></g>`;
    vb="0 0 360 630";
  }
  [0,1.1,2.2].forEach(d=>dots+=dot("p0",d,B,2.6));
  cols.forEach(i=>{ dots+=dot("p1"+i,0.4+i*0.7,B,3); dots+=dot("p2"+i,0.9+i*0.6,B,2.8); dots+=dot("p3"+i,1.4+i*0.5,O,3); });
  return `<svg class="flow ${v?"flow-v":"flow-h"}" viewBox="${vb}" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="Animated supply chain: product moves from the plant to a mother depot, feeder depots, distributors and finally the farmer's field. One feeder depot holds ageing stock.">${paths}${dots}${nodes}${aged}${labels}</svg>`;
}
function flowHTML(){ return `<div class="flow-wrap">${flowSVG(false)}${flowSVG(true)}</div>`; }
function bindFlow(){
  let reduce=false; try{ reduce=matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  document.querySelectorAll("svg.flow, svg.hx-svg").forEach(s=>{ if(reduce && s.pauseAnimations) s.pauseAnimations(); });
  const fw=document.querySelector("#plant-to-field .flow-wrap");
  document.querySelectorAll(".stop[data-stop]").forEach(st=>{
    if(st.dataset.hb) return; st.dataset.hb="1";
    const on=()=>{ if(fw) fw.dataset.hl=st.dataset.stop; }, off=()=>{ if(fw) delete fw.dataset.hl; };
    st.addEventListener("mouseenter",on); st.addEventListener("focusin",on);
    st.addEventListener("mouseleave",off); st.addEventListener("focusout",off);
  });
  bindReveal(reduce);
}
/* sections slide in as they reach the screen; nothing is hidden without script */
function bindReveal(reduce){
  if(reduce || !("IntersectionObserver" in window)) return;
  const els=[...document.querySelectorAll("section:not(.hx) .sec-head, section:not(.hx) .sec-split, .flow-card, .stops, .pillars, .pains, .doors, .calc, .offers, .cases, .team, .cta-band")].filter(e=>!e.dataset.rv);
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }),{threshold:.12, rootMargin:"0px 0px -6% 0px"});
  els.forEach(e=>{ const r=e.getBoundingClientRect(); e.dataset.rv="1"; if(r.top < innerHeight*.9) return; e.classList.add("rv"); io.observe(e); });
}
/* count-up on first view; numbers are already correct at rest */
function bindCounts(){
  const els=[...document.querySelectorAll("[data-count]")]; if(!els.length) return;
  let reduce=false; try{ reduce=matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce || !("IntersectionObserver" in window)) return;
  const run=el=>{ const end=+el.dataset.count, t0=performance.now(), d=1100; const step=t=>{ const k=Math.min(1,(t-t0)/d), e=1-Math.pow(1-k,3); el.textContent=Math.round(end*e); if(k<1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ run(en.target); io.unobserve(en.target); } }),{threshold:.6});
  els.forEach(el=>io.observe(el));
}


export const SVC_SLUG = {sop:"sop-demand-forecasting", network:"inventory", manufacturing:"manufacturing", procurement:"procurement", systems:"erp", gtm:"sales", readiness:"investor-readiness", people:"training-workshops", liquidation:"stock-clearance"};
export const SLUG_SVC = Object.fromEntries(Object.entries(SVC_SLUG).map(([k,v])=>[v,k]));
const ROUTES = {home:"/", situations:"/situations", services:"/services", approach:"/how-we-work", work:"/success-stories", team:"/about", insights:"/field-guides", contact:"/contact", careers:"/careers"};
export function toPaths(html){
  return html
    .replace(/href="#svc-([a-z0-9-]+)"/g,(m,id)=>`href="/services/${SVC_SLUG[id]||id}"`)
    .replace(/href="#sit-([a-z0-9-]+)"/g,(m,id)=>`href="/situations/${id}"`)
    .replace(/href="#case-([a-z0-9-]+)"/g,(m,id)=>`href="/success-stories/${id}"`)
    .replace(/href="#(home|situations|services|approach|work|team|insights|contact|careers)"/g,(m,k)=>`href="${ROUTES[k]}"`);
}
export function bindAll(){
  drawSeason(); bindCalc(); bindContact(); bindApply(); bindPortraits(); bindGrace(); bindCopy(); bindFlow(); bindCounts(); bindPains();
}
export { home, situations, situationDetail, services, serviceDetail, approach, work, caseDetail, team, insights, contact, careers, notFound,
  pageHead, ctaBand, photo, PH, SERVICES, SITUATIONS, CASES, TEAM, ARTICLES, OFFICE, PILLARS, HOME_FAQ, WORKED_AT };
