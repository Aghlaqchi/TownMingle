/* =================================================================
   TownMingle site data: edit here to update the whole site.
   Each project needs: id, name, county, status (build | plan | pause | dead | policy),
   label, updated (YYYY-MM-DD), lat/lng (approximate), summary, source, sourceName.
   ================================================================= */
window.TM_PROJECTS = [
  {id:'loudoun-pause', name:'Loudoun County ("Data Center Alley")', county:'Loudoun', developer:'Multiple',
   status:'pause', label:'New rezonings paused', updated:'2026-11-18', lat:39.0438, lng:-77.4874,
   summary:'The world\'s largest data center cluster, with about 245 buildings built or under construction. On Nov. 17, 2026, the Board of Supervisors paused action on new legislative data center and substation applications for up to 12 months while it rewrites its standards. Projects that were already approved continue to be built.',
   source:'https://www.loudoun.gov/m/NewsFlash/Home/Detail/10993', sourceName:'Loudoun County'},
  {id:'edgecore-sterling', name:'EdgeCore Sterling campus (AS01 & AS02)', county:'Loudoun', developer:'EdgeCore Digital Infrastructure',
   status:'build', label:'Under construction', updated:'2026-04-22', lat:39.0068, lng:-77.4286,
   summary:'Two fully leased hyperscale buildings totaling about 685,000 sq ft, backed by $1.5 billion in financing. First occupancy is scheduled for November 2026 (AS01) and July 2027 (AS02).',
   source:'https://virginiabusiness.com/edgecore-secures-1-5b-toward-sterling-data-centers-construction/', sourceName:'Virginia Business'},
  {id:'amazon-gwu-ashburn', name:'Amazon campus proposal at GWU\'s Ashburn campus', county:'Loudoun', developer:'Amazon',
   status:'pause', label:'Facing opposition', updated:'2026-08-31', lat:39.0300, lng:-77.4700,
   summary:'Amazon has proposed four data center buildings at George Washington University\'s Virginia Science and Technology Campus in Ashburn. The plan has drawn opposition in Loudoun.',
   source:'https://virginiabusiness.com/blog/tag/data-centers/page/3/', sourceName:'Virginia Business'},
  {id:'edgecore-louisa', name:'EdgeCore Louisa County campus', county:'Louisa', developer:'EdgeCore Digital Infrastructure',
   status:'plan', label:'Planned', updated:'2026-04-22', lat:38.0250, lng:-77.9970,
   summary:'A planned $17 billion, 3.9 million sq ft campus on 697 acres bought in 2025. It is one of the largest announced investments in Virginia.',
   source:'https://virginiabusiness.com/edgecore-secures-1-5b-toward-sterling-data-centers-construction/', sourceName:'Virginia Business'},
  {id:'culpeper-tech-zone', name:'Culpeper Technology Zone', county:'Culpeper', developer:'Cielo, EdgeCore and others',
   status:'plan', label:'Approved / building', updated:'2026-04-24', lat:38.4730, lng:-77.9970,
   summary:'Several campuses have been approved beside the town of Culpeper, including Cielo Digital Infrastructure\'s 1.4 million sq ft project on Nalles Mill Road and an EdgeCore site. Local groups have raised concerns about power supply and new transmission lines.',
   source:'https://www.datacenterdynamics.com/en/news/virginias-culpeper-county-approves-cielo-digital-infrastructure-data-center-proposal/', sourceName:'DCD'},
  {id:'stack-berry-hill', name:'Stack Infrastructure, Berry Hill Megasite', county:'Pittsylvania', developer:'Stack Infrastructure',
   status:'plan', label:'Planning', updated:'2026-07-01', lat:36.5900, lng:-79.5400,
   summary:'Stack is moving ahead with planning for a proposed campus of up to $100 billion at the Southern Virginia Megasite, after the July 2026 state budget settled a tax-exemption dispute.',
   source:'https://virginiabusiness.com/virginia-budget-stack-100b-data-center-project/', sourceName:'Virginia Business'},
  {id:'vantage-stafford', name:'Vantage Data Centers, Stafford County', county:'Stafford', developer:'Vantage Data Centers',
   status:'plan', label:'Announced', updated:'2025-12-31', lat:38.4220, lng:-77.4080,
   summary:'A $2.25 billion project announced in 2025.',
   source:'https://virginiabusiness.com/virginia-2025-data-center-pharma-growth', sourceName:'Virginia Business'},
  {id:'cleanarc-caroline', name:'CleanArc Data Centers, Caroline County', county:'Caroline', developer:'CleanArc Data Centers',
   status:'plan', label:'Announced', updated:'2025-12-31', lat:38.0500, lng:-77.3460,
   summary:'A $3 billion project announced in 2025.',
   source:'https://virginiabusiness.com/virginia-2025-data-center-pharma-growth', sourceName:'Virginia Business'},
  {id:'frederick-review', name:'Frederick County proposals (incl. Virginia Technology Park)', county:'Frederick', developer:'Multiple',
   status:'pause', label:'Under review', updated:'2026-07-14', lat:39.1850, lng:-78.1630,
   summary:'Frederick County has one small data center near Middletown. In July 2026, supervisors weighed a countywide ban after months of community pushback. Two proposals already under review would be considered separately.',
   source:'https://virginiabusiness.com/frederick-supervisors-to-consider-countywide-ban-of-data-centers/', sourceName:'Virginia Business'},
  {id:'pw-digital-gateway', name:'Prince William Digital Gateway', county:'Prince William', developer:'QTS / Compass (withdrawn)',
   status:'dead', label:'Cancelled', updated:'2026-08-05', lat:38.8330, lng:-77.5900,
   summary:'The 2,100-acre corridor proposed along Pageland Lane stalled after courts ruled against its rezoning. Compass Datacenters withdrew in April 2026, and the project is now considered dead.',
   source:'https://www.pwcva.gov/department/planning-office/pw-digital-gateway', sourceName:'Prince William County'},
  {id:'chesapeake-pause', name:'Chesapeake pause on data center applications', county:'Chesapeake (city)', developer:'n/a',
   status:'policy', label:'Policy watch', updated:'2026-08-31', lat:36.7682, lng:-76.2875,
   summary:'Chesapeake City Council voted to pause consideration of data center applications for up to eight months.',
   source:'https://virginiabusiness.com/blog/tag/data-centers/page/3/', sourceName:'Virginia Business'},
  {id:'statewide-moratorium', name:'Proposed statewide data center moratorium', county:'Statewide', developer:'n/a',
   status:'policy', label:'Policy watch', updated:'2026-10-15', lat:37.5407, lng:-77.4360,
   summary:'A Virginia state senator has proposed a three-year statewide moratorium on new data centers. Watch the 2027 General Assembly session.',
   source:'https://www.datacenterdynamics.com/en/tags/paul-keyser/', sourceName:'DCD'}
];

/* Gear guides, grouped by role. q = Amazon search phrase */
window.TM_GEAR = [
  {role:'Electrical', title:'Arc-flash PPE', who:'Electricians, commissioning techs', pick:true,
   look:['Arc rating (cal/cm²) that matches the PPE category on your energized-work permit','Hood or face shield, balaclava and FR clothing as a matched set','Labels citing NFPA 70E and ASTM F1506'], q:'arc flash ppe kit'},
  {role:'Electrical', title:'Insulated hand tools', who:'Electricians', pick:true,
   look:['Rated to 1000V; tested to IEC 60900 / ASTM F1505','Two-color insulation so wear shows','A kit that matches the terminals you actually work on'], q:'1000v insulated tool set'},
  {role:'Electrical', title:'Voltage testers & meters', who:'Electricians, facility techs',
   look:['CAT III / CAT IV rating for the circuits you test','A proving unit for the live-dead-live check','Non-contact testers only as a backup, never your main test'], q:'cat iv multimeter voltage tester'},
  {role:'Electrical', title:'Lockout / tagout kits', who:'Electrical & mechanical crews',
   look:['Personal padlocks keyed to one person','Breaker lockouts that fit your panel brands','Tags with space for name, date and reason'], q:'lockout tagout kit electrical'},
  {role:'Construction', title:'Hard hats', who:'Everyone on site', pick:true,
   look:['ANSI Z89.1 rated; Type II protects against side impact','Class E for electrical work','A chin strap and a suspension you can adjust'], q:'class e type 2 hard hat'},
  {role:'Construction', title:'Eye & hand protection', who:'Everyone on site',
   look:['Safety glasses marked ANSI Z87.1+','Anti-fog lenses for cold mornings','Cut-resistant gloves graded by ANSI/ISEA 105 level'], q:'ansi z87 anti fog safety glasses'},
  {role:'Construction', title:'Work boots', who:'Everyone on site', pick:true,
   look:['ASTM F2413 safety-toe rating','EH (electrical hazard) rated soles for electrical work','Waterproof, slip-resistant soles for active sites'], q:'eh rated composite toe work boots'},
  {role:'Construction', title:'Hi-vis & cold-weather gear', who:'Construction crews, flaggers',
   look:['ANSI/ISEA 107 Class 2 or Class 3','FR-rated hi-vis if you also work near arc hazards','Layers for winter dawn shifts'], q:'ansi class 3 hi vis winter jacket'},
  {role:'Construction', title:'Fall protection', who:'Steel, roofing and MEP crews',
   look:['Full-body harness to ANSI Z359.11','Self-retracting lifeline or shock-absorbing lanyard matched to your anchor','Inspection before every use, plus a documented annual inspection'], q:'full body harness ansi z359'},
  {role:'Technicians', title:'Hearing protection', who:'Data hall, generator and chiller areas',
   look:['Noise reduction rating (NRR) suited to the area','Earmuffs that fit under a hard hat, or comfortable foam plugs for long shifts','Electronic muffs if you need to hear radios'], q:'electronic hearing protection earmuffs'},
  {role:'Technicians', title:'Fiber & network tools', who:'Low-voltage and network techs',
   look:['Fiber inspection scope and one-click cleaners','A cable certifier or tester for the cable category you install','Label printer for rack and patch documentation'], q:'fiber optic one click cleaner kit'},
  {role:'Technicians', title:'Work lights & headlamps', who:'Techs in dim aisles and ceiling spaces',
   look:['A rechargeable headlamp that fits on a hard hat','A magnetic work light for panels','Check site rules on what you may bring into data halls'], q:'hard hat headlamp rechargeable'},
  {role:'Security', title:'Security officer kit', who:'Site security & guard staff', pick:true,
   look:['A rechargeable flashlight with a long runtime','A two-way radio that works with the site system (ask first)','Weatherproof notebook, duty belt, cold-weather gloves'], q:'security guard flashlight rechargeable'},
  {role:'Security', title:'Yard & laydown-area cameras', who:'Contractor yards, laydown areas',
   look:['Solar or cellular trailer cameras for sites with no power','Business-grade storage and remote viewing','Follow the site owner\'s security and privacy policy'], q:'solar cellular security camera construction site'},
  {role:'Security', title:'Lock boxes & padlocks', who:'Contractor yards, gang boxes',
   look:['Outdoor-rated, shrouded-shackle padlocks','Keyed-alike sets for crews','Lock boxes for keys that must stay on site'], q:'shrouded shackle padlock keyed alike'}
];

/* Towns near the main clusters */
window.TM_TOWNS = [
  {name:'Ashburn & Sterling', county:'Loudoun', near:'Data Center Alley', note:'The heart of the corridor. Plenty of extended-stay hotels and food options along Route 28 and Loudoun County Parkway. Rush-hour traffic is heavy, so live close.'},
  {name:'Leesburg', county:'Loudoun', near:'Western Loudoun sites', note:'A historic downtown with restaurants and the W&OD trail. A quieter base a short drive from Ashburn.'},
  {name:'Manassas & Gainesville', county:'Prince William', near:'Prince William clusters', note:'A large existing data center cluster with more affordable rents than Loudoun. VRE commuter rail connects to the wider region.'},
  {name:'Culpeper', county:'Culpeper', near:'Culpeper Technology Zone', note:'A small-town base with a walkable downtown. Short-term rentals fill up fast during big builds, so book early.'},
  {name:'Winchester & Middletown', county:'Frederick', near:'Northern Shenandoah Valley', note:'Valley living with easy access to I-81 and I-66 and lower costs than Northern Virginia.'},
  {name:'Louisa & Lake Anna', county:'Louisa', near:'Louisa County campus', note:'A rural area with few hotels. Many crews stay in Charlottesville, Fredericksburg or lake rentals.'},
  {name:'Fredericksburg & Stafford', county:'Stafford', near:'Stafford & Caroline projects', note:'Plenty of chain hotels along I-95 and a lively downtown. A good base for projects south of the Beltway.'},
  {name:'Danville & Chatham', county:'Pittsylvania', near:'Berry Hill Megasite', note:'A Southside Virginia base for the Berry Hill project, with a low cost of living and a River District downtown.'}
];

/* Directory categories (real listings are added in TM_LISTINGS once businesses sign up) */
window.TM_CATEGORIES = ['Security & access control','Electrical subcontractors','Mechanical & HVAC','Staffing & recruiting','Worker housing','Catering & food trucks','Equipment rental','Cleaning & janitorial','Transportation & shuttles','Training & certification'];

/* Paid or free listings. Add approved businesses here. Example format:
   {name:'Acme Security', category:'Security & access control', area:'Loudoun, Prince William', blurb:'Licensed site security…', url:'https://…', phone:'', featured:true}
*/
window.TM_LISTINGS = [];

/* Paid job posts. Add approved posts here. Example format:
   {title:'Data Center Electrician', company:'Acme Electric', location:'Ashburn, VA', type:'Full-time', pay:'$38–48/hr', url:'https://…', posted:'2026-12-10', featured:false}
*/
window.TM_JOBS = [];

/* Free career resources (shown on the Jobs page) */
window.TM_RESOURCES = [
  {name:'Virginia Workforce Connection', desc:'The state\'s official job search and career center site.', url:'https://www.vawc.virginia.gov/'},
  {name:'Virginia Career Works', desc:'Local workforce centers with free training help and job placement.', url:'https://virginiacareerworks.com/'},
  {name:'OSHA Outreach Training (10 & 30-hour)', desc:'The safety cards many construction sites require. Find authorized trainers here.', url:'https://www.osha.gov/training/outreach'},
  {name:'IBEW (electrical apprenticeships)', desc:'Find your local electrical union and its apprenticeship program.', url:'https://www.ibew.org/'}
];
