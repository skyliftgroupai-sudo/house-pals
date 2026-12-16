import type { Area } from "./types";

/** Listed north to south, the order they sit in along the Peninsula. */
export const areas: Area[] = [
  {
    slug: "san-francisco-ca",
    city: "San Francisco",
    zips: "San Francisco ZIP codes",
    h1: "Professional House Cleaning Services in San Francisco, CA",
    lead: "Flats with twelve-foot ceilings, studios above a café, offices off Market Street. We’ve cleaned for city customers from our San Bruno base since 1994.",
    hero: "goldenGate",
    seo: {
      title: "House Cleaning Services in San Francisco, CA | House Pals",
      description: "House, apartment and building cleaning in San Francisco from a Peninsula company founded in 1994. Notes on parking, walk-ups and older homes, plus free quotes.",
      primary: "house cleaning San Francisco",
      secondary: ["house cleaning services San Francisco", "cleaning service San Francisco", "San Francisco house cleaners"],
      entities: ["San Francisco", "Victorian flat", "condominium", "Sunset District", "Mission District"],
      intent: "Transactional, local",
    },
    company: {
      h2: "Your Trusted San Francisco Cleaning Company",
      body: [
        "House Pals cleans homes, apartments, offices and shared building areas in San Francisco. We’re based about twelve miles south in San Bruno, which puts us a short drive from the southern neighborhoods and within reach of the rest of the city.",
        "San Francisco homes don’t follow a pattern. A Victorian flat has carved trim and picture rails that hold dust. A new condo has glass, stone and a freight elevator you have to reserve. We ask about the building first, because it changes how we plan the visit.",
      ],
    },
    servicesH2: "Our Cleaning Services in San Francisco",
    services: [
      { h3: "Residential House Cleaning", text: "One-time or regular visits for houses and flats, with your priorities on the list.", href: "/services/house-cleaning/", link: "How house cleaning works" },
      { h3: "Deep Cleaning", text: "Detailed work on trim, tile and kitchens. Often the right first visit for an older flat.", href: "/services/deep-cleaning/", link: "What a deep cleaning covers" },
      { h3: "Apartment Cleaning", text: "Studios, one-bedrooms and condos, including walk-ups and buildings with a front desk.", href: "/services/apartment-cleaning/", link: "Cleaning for apartments" },
      { h3: "Move-In & Move-Out Cleaning", text: "Empty-unit cleaning around your lease dates.", href: "/services/move-in-move-out-cleaning/", link: "See the move-out checklist" },
      { h3: "Commercial Cleaning", text: "Offices, shops and apartment building common areas.", href: "/services/commercial-cleaning/", link: "Cleaning for businesses" },
    ],
    neighborhoods: {
      h2: "San Francisco Neighborhoods We Serve",
      lead: "We take requests from across the city. These are areas we’re happy to schedule:",
      list: ["Sunset", "Parkside", "Richmond", "West Portal", "Noe Valley", "Glen Park", "Mission", "Bernal Heights", "Castro", "Excelsior", "Outer Mission", "Visitacion Valley", "Potrero Hill", "SoMa", "Marina", "Pacific Heights"],
      note: "Don’t see yours? Send us the ZIP code and we’ll tell you.",
    },
    local: {
      h2: "What to Tell Us About a San Francisco Home",
      items: [
        { h3: "Parking and street sweeping", text: "Sweeping hours and two-hour zones decide where we can leave a vehicle with equipment. Let us know your block’s rules or a driveway we can use." },
        { h3: "Stairs and elevators", text: "Tell us about walk-up flights, or if your building needs an elevator reserved." },
        { h3: "Period details", text: "Plaster medallions, picture rails and old varnish need dry dusting and a light touch. Point out anything fragile." },
      ],
    },
    why: {
      h2: "Why San Francisco Customers Choose House Pals",
      body: [
        "We’re a small company with an owner you can talk to. Vickie Vasiloudis founded House Pals in 1994 and still runs it.",
        "We look for eco-friendly products first, we bring our own supplies, and customers who’ve stayed for ten years or more mention that they see the same workers over time.",
      ],
    },
    cost: {
      h2: "House Cleaning Costs in San Francisco",
      body: [
        "We quote each San Francisco home individually. The number of bathrooms, the condition, the frequency and how easy it is to reach the unit all count. A third-floor walk-up with no parking takes longer than the same flat with a garage.",
        "Send us the basics and we’ll give you a price at no charge and with no obligation.",
      ],
    },
    reviews: { h2: "Customer Experiences", lead: "From long-time House Pals customers.", keys: ["kris", "bret"] },
    faqs: [
      { q: "Do you charge extra to come to San Francisco?", a: "Your quote covers the visit at your address, so you’ll know the full price before you book." },
      { q: "Can you clean my flat while I’m at work?", a: "Yes. We’ll agree on keys, a lockbox or front-desk access beforehand." },
      { q: "Do you clean common areas in San Francisco buildings?", a: "Yes. We clean lobbies, hallways, stairwells, laundry rooms and garages for owners, managers and HOAs. See [common area cleaning](/services/hoa-cleaning/)." },
    ],
    nearby: ["daly-city-ca", "south-san-francisco-ca"],
    cta: { h2: "Request Your San Francisco Cleaning Quote", text: "Tell us the neighborhood, the size of the place and how we get in." },
  },
  {
    slug: "daly-city-ca",
    city: "Daly City",
    zips: "94014, 94015",
    h1: "House Cleaning Services in Daly City, CA",
    lead: "Fog, damp windows and homes built wall to wall. Daly City houses have their own upkeep, and we clean them regularly or once.",
    hero: "window",
    seo: {
      title: "House Cleaning in Daly City, CA | House Pals",
      description: "House and apartment cleaning in Daly City, from Westlake to the Top of the Hill. Advice on fog and window moisture, services available and free quotes.",
      primary: "house cleaning services Daly City",
      secondary: ["cleaning service Daly City", "deep cleaning services Daly City", "Daly City house cleaners"],
      entities: ["Daly City", "Westlake", "Serramonte", "fog", "condensation"],
      intent: "Transactional, local",
    },
    company: {
      h2: "A Local Cleaning Company Near Daly City",
      body: [
        "Daly City sits right between our San Bruno base and San Francisco. We clean houses, apartments and shared buildings here for homeowners, renters and property managers.",
        "Much of the city was built in the years after World War II, in rows of homes with the garage below and the living space above. That layout means stairs, a busy entry and a kitchen that everyone walks through.",
      ],
    },
    servicesH2: "Cleaning Services Available in Daly City",
    services: [
      { h3: "Regular House Cleaning", text: "Weekly, biweekly or monthly visits. A steady schedule also helps you stay ahead of moisture on sills.", href: "/services/recurring-cleaning/", link: "Compare cleaning schedules" },
      { h3: "Deep Cleaning", text: "A full reset of kitchens, bathrooms and trim, including window tracks.", href: "/services/deep-cleaning/", link: "See what’s included" },
      { h3: "Apartment & Condo Cleaning", text: "For units of any size, occupied or between tenants.", href: "/services/apartment-cleaning/", link: "Apartment cleaning details" },
      { h3: "Building & Common Area Cleaning", text: "Hallways, stairs, laundry rooms and garages.", href: "/services/property-management-cleaning/", link: "For property managers" },
    ],
    neighborhoods: {
      h2: "Daly City Neighborhoods",
      lead: "We schedule cleanings throughout the 94014 and 94015 ZIP codes, including:",
      list: ["Westlake", "St. Francis Heights", "Serramonte", "Top of the Hill", "Crocker", "Southern Hills", "Bayshore"],
      note: "We also clean in neighboring Broadmoor and Colma on request. Ask us to confirm your address.",
    },
    local: {
      h2: "Living With the Fog",
      items: [
        { h3: "Window sills and tracks", text: "Cool, damp air meets warm glass and water collects on the sill. Wiping it weekly stops the black spotting that’s hard to remove later." },
        { h3: "Bathrooms that don’t dry", text: "Run the fan for twenty minutes after a shower and leave the door open. Ask us to pay attention to grout and the ceiling line." },
        { h3: "When cleaning isn’t enough", text: "We can wipe surface mildew from hard surfaces. Recurring or widespread mold points to a moisture problem, and that needs a specialist." },
      ],
    },
    why: {
      h2: "Why Call House Pals",
      body: [
        "You’ll deal with a company that has worked on this part of the Peninsula since 1994, not a call center. We’re woman-owned, we look for eco-friendly products first, and we’ll tell you plainly if a job isn’t right for us.",
      ],
    },
    cost: {
      h2: "What House Cleaning Costs in Daly City",
      body: [
        "Your price depends on the size of the home, how long it’s been since a thorough clean and how often you want us. Split-level homes with several bathrooms take longer than single-floor apartments. Quotes are free.",
      ],
    },
    reviews: { h2: "What Regular Customers Say", lead: "A review from a customer on a recurring schedule.", keys: ["jackie"] },
    faqs: [
      { q: "Do you clean in both 94014 and 94015?", a: "Yes. We serve both Daly City ZIP codes." },
      { q: "Can you clean interior windows?", a: "Yes, as an add-on to a house or deep cleaning. Tell us roughly how many windows you have." },
      { q: "Do you offer spring cleaning in Daly City?", a: "Yes. A spring cleaning is a [deep cleaning](/services/deep-cleaning/) planned for the season, and it’s a good time to add blinds and windows." },
    ],
    nearby: ["san-francisco-ca", "south-san-francisco-ca", "san-bruno-ca"],
    cta: { h2: "Get a Cleaning Quote in Daly City", text: "Share your neighborhood and the rooms you care about most." },
  },
  {
    slug: "south-san-francisco-ca",
    city: "South San Francisco",
    zips: "94080",
    h1: "House and Office Cleaning in South San Francisco, CA",
    lead: "Our next-door neighbor. We clean homes on the hills, apartments near downtown and workplaces east of 101.",
    hero: "meeting",
    seo: {
      title: "House & Office Cleaning, South San Francisco | House Pals",
      description: "House cleaning, office cleaning and building upkeep in South San Francisco, CA 94080. A neighboring San Bruno company since 1994. Request a free quote.",
      primary: "house cleaning South San Francisco",
      secondary: ["office cleaning South San Francisco", "cleaning services South San Francisco", "janitorial service South San Francisco"],
      entities: ["South San Francisco", "Sign Hill", "Oyster Point", "Westborough", "biotech office"],
      intent: "Transactional, local",
    },
    company: {
      h2: "Homes on the Hill, Offices by the Bay",
      body: [
        "South San Francisco is really two places. West of the freeway are family neighborhoods around Sign Hill and Westborough. East of it, toward Oyster Point, are offices and life-science campuses.",
        "House Pals is based one city south, in San Bruno. We clean on both sides of the freeway: houses and apartments, offices, and the shared areas of residential buildings.",
      ],
    },
    servicesH2: "Services in South San Francisco",
    services: [
      { h3: "House Cleaning", text: "One-time visits or a regular schedule for homes across 94080.", href: "/services/house-cleaning/", link: "House cleaning details" },
      { h3: "Office Cleaning", text: "Desks, kitchens, restrooms and meeting rooms. We clean office space, not laboratories or clean rooms.", href: "/services/office-cleaning/", link: "Plan an office schedule" },
      { h3: "Janitorial Service", text: "Daily, weekly or monthly upkeep for a workplace or building.", href: "/services/janitorial-services/", link: "How a service plan works" },
      { h3: "HOA & Common Areas", text: "Townhome and condo communities with shared halls, garages or laundry rooms.", href: "/services/hoa-cleaning/", link: "Common area cleaning" },
      { h3: "Post-Construction Cleaning", text: "Dust removal after remodels and tenant improvements.", href: "/services/post-construction-cleaning/", link: "After a remodel" },
    ],
    neighborhoods: {
      h2: "Where We Work in South San Francisco",
      lead: "Residential and commercial addresses, including:",
      list: ["Downtown and Grand Avenue", "Sign Hill", "Westborough", "Buri Buri", "Sunshine Gardens", "Winston Manor", "Avalon Park", "Oyster Point"],
      note: "All within ZIP code 94080.",
    },
    local: {
      h2: "Two Kinds of Dust",
      items: [
        { h3: "At home", text: "The city is known for its wind, and fine grit finds its way through doors and window frames. Entry mats and a weekly vacuum near the doors make the biggest difference." },
        { h3: "At work", text: "In an office it’s paper dust, printer areas and vents. Those go on a monthly rotation in most plans, with kitchens and restrooms at every visit." },
      ],
    },
    why: {
      h2: "Why Neighbors Call Us",
      body: [
        "We’re minutes away in San Bruno, we’ve been in business since 1994, and we handle both homes and workplaces. One of our customers has used us for a house and an office in the same year.",
      ],
    },
    cost: {
      h2: "Cleaning Costs in South San Francisco",
      body: [
        "Homes are priced by size, condition and frequency. Offices are priced by floor area, restrooms and visits per week. Either way the consultation is free and you’ll have a figure before you commit.",
      ],
    },
    reviews: { h2: "From a Home and Office Customer", lead: "Keith has used House Pals for both.", keys: ["keith"] },
    faqs: [
      { q: "Do you clean laboratories?", a: "No. We clean the office, kitchen, lobby and restroom areas of a building. Lab and clean-room work needs a specialist contractor." },
      { q: "Is South San Francisco the same service area as San Francisco?", a: "They’re separate cities and we serve both. See our [San Francisco page](/service-areas/san-francisco-ca/) if you’re in the city." },
      { q: "Can you clean our office before the workday?", a: "Ask us during the consultation. We’ll tell you which visit times we can offer." },
    ],
    nearby: ["san-bruno-ca", "daly-city-ca", "san-francisco-ca"],
    cta: { h2: "Request a Quote in South San Francisco", text: "Tell us if it’s a home or a workplace, and we’ll ask the right questions." },
  },
  {
    slug: "san-bruno-ca",
    city: "San Bruno",
    zips: "94066",
    h1: "House Cleaning in San Bruno, CA: Our Home Base",
    lead: "This is where House Pals is based and where Vickie lives. We’ve cleaned San Bruno homes and buildings since 1994.",
    hero: "kitchen",
    seo: {
      title: "San Bruno Cleaning Company Since 1994 | House Pals",
      description: "Based in San Bruno, CA 94066. House Pals cleans homes, apartments, HOAs and offices from Crestmoor to Belle Air. Meet your local cleaning company.",
      primary: "cleaning company San Bruno CA",
      secondary: ["cleaning services San Bruno", "San Bruno cleaners", "local cleaning company 94066"],
      entities: ["San Bruno", "Crestmoor", "Rollingwood", "El Camino Real", "94066", "San Mateo County"],
      intent: "Local, navigational and transactional",
    },
    company: {
      h2: "San Bruno’s Own Cleaning Company",
      body: [
        "House Pals is a San Bruno business. Vickie Vasiloudis grew up one town over in Millbrae, founded the company in 1994 and lives in San Bruno today.",
        "That has practical benefits. We know which streets back up near the airport and how steep the driveways get above Skyline. When a customer calls with a short-notice job, being close helps. Mike T. in San Bruno wrote that we were at his house with two hours’ notice.",
      ],
    },
    servicesH2: "What We Clean in San Bruno",
    services: [
      { h3: "Houses", text: "From single-story homes in the flats to larger houses up the hill.", href: "/services/house-cleaning/", link: "House and maid service" },
      { h3: "Deep and Spring Cleaning", text: "A detailed clean once or twice a year, or before regular visits begin.", href: "/services/deep-cleaning/", link: "Deep cleaning in San Bruno" },
      { h3: "Apartment Buildings", text: "Common areas, laundry rooms, garages and vacant units for owners and managers.", href: "/services/property-management-cleaning/", link: "Property management cleaning" },
      { h3: "Offices and Shops", text: "Regular cleaning for workplaces and storefronts.", href: "/services/commercial-cleaning/", link: "Commercial cleaning in San Bruno" },
      { h3: "Janitorial Upkeep", text: "Set visits, set tasks, one contact.", href: "/services/janitorial-services/", link: "Janitorial service" },
    ],
    neighborhoods: {
      h2: "San Bruno Neighborhoods",
      lead: "We clean throughout 94066, on both sides of El Camino Real:",
      list: ["Crestmoor", "Rollingwood", "Portola Highlands", "Monte Verde", "Pacific Heights", "Mills Park", "Huntington Park", "San Bruno Park", "Belle Air", "The Crossing"],
      note: "If you’re in San Bruno, we can reach you.",
    },
    local: {
      h2: "Cleaning Notes for San Bruno Homes",
      items: [
        { h3: "Up the hill", text: "Homes near Skyline Boulevard get more fog and wind than the flats. Expect damp sills, salt film on glass and leaves at the door." },
        { h3: "Down by the tracks and the airport", text: "Homes closer to the rail line, the freeways and SFO tend to collect a darker, finer dust. Sills, blinds and the tops of door frames are worth adding to your list." },
        { h3: "Mid-century layouts", text: "Plenty of San Bruno homes date from the 1940s to 1960s. Original tile and hardwood can last for decades more with mild cleaners and very little water." },
      ],
    },
    why: {
      h2: "Why San Bruno Chooses House Pals",
      body: [
        "Because we’re neighbors, and because a small company here lives on its name. You can reach the owner, we look for eco-friendly products first, and we give back through [Cleaning for a Reason](/cleaning-for-a-reason/).",
      ],
    },
    cost: {
      h2: "Getting a Price in San Bruno",
      body: [
        "The quote is free. We’ll ask about size, condition and how often you’d like us. Several reviewers mention that we came by to look at the job within a day of their call. Read more about [what affects house cleaning prices](/services/house-cleaning/).",
      ],
    },
    reviews: { h2: "A Review From San Bruno", lead: "One of our San Bruno customers, in their own words.", keys: ["mike"] },
    faqs: [
      { q: "Is House Pals really based in San Bruno?", a: "Yes. We’ve been a San Bruno business since 1994 and serve customers at their own address. We don’t have a walk-in office." },
      { q: "Can you come today?", a: "Sometimes. Call (415) 922-4333 on a weekday between 9 am and 5 pm and we’ll tell you what’s possible." },
      { q: "Which nearby cities do you cover?", a: "[Millbrae](/service-areas/millbrae-ca/) to the south, and [South San Francisco](/service-areas/south-san-francisco-ca/), [Daly City](/service-areas/daly-city-ca/) and [San Francisco](/service-areas/san-francisco-ca/) to the north." },
    ],
    nearby: ["millbrae-ca", "south-san-francisco-ca", "daly-city-ca"],
    cta: { h2: "Ask for a Quote From Your Neighbors", text: "Call us, or send a few details and we’ll get back to you." },
  },
  {
    slug: "millbrae-ca",
    city: "Millbrae",
    zips: "94030",
    h1: "House Cleaning Services in Millbrae, CA",
    lead: "House Pals started, in a way, in Millbrae. It’s where our founder cleaned her family’s home as a girl.",
    hero: "bedroom",
    seo: {
      title: "House Cleaning Services in Millbrae, CA | House Pals",
      description: "House cleaning in Millbrae, CA 94030 by a company whose founder grew up here. Regular visits, deep cleaning and building care. Ask for a free quote.",
      primary: "house cleaning Millbrae",
      secondary: ["house cleaning service Millbrae", "maid service Millbrae", "deep cleaning Millbrae"],
      entities: ["Millbrae", "Millbrae Highlands", "Mills Estate", "94030", "San Mateo County"],
      intent: "Transactional, local",
    },
    company: {
      h2: "A Cleaning Company With Roots in Millbrae",
      body: [
        "Vickie Vasiloudis learned to clean in her family’s home in Millbrae. She founded House Pals in 1994, and the company is still based just up the road in San Bruno.",
        "Millbrae is a city of mostly single-family homes, many of them on the hillside with big windows facing the bay. They’re homes people stay in for decades, so a lot of the work here is steady upkeep.",
      ],
    },
    servicesH2: "Cleaning Services for Millbrae Homes and Buildings",
    services: [
      { h3: "Recurring Cleaning", text: "Weekly, biweekly or monthly visits that keep a family home in order.", href: "/services/recurring-cleaning/", link: "Choose a schedule" },
      { h3: "Deep and Spring Cleaning", text: "A thorough clean before holidays, guests or the new season.", href: "/services/deep-cleaning/", link: "What’s in a deep cleaning" },
      { h3: "Eco-Friendly Cleaning", text: "Our first choice of product is the gentler one, for homes with grandchildren, pets or allergies.", href: "/services/eco-friendly-cleaning/", link: "Our approach to products" },
      { h3: "Office & Building Cleaning", text: "For offices, shops and apartment buildings along El Camino Real and Broadway.", href: "/services/commercial-cleaning/", link: "Cleaning for businesses" },
    ],
    neighborhoods: {
      h2: "Neighborhoods in Millbrae",
      lead: "We clean across 94030, including:",
      list: ["Millbrae Highlands", "Mills Estate", "Millbrae Meadows", "Green Hills", "Capuchino", "Marina Vista", "Downtown Broadway"],
      note: "Just over the line in Burlingame or San Bruno? Ask us and we’ll check the address.",
    },
    local: {
      h2: "What We Pay Attention To Here",
      items: [
        { h3: "Big windows", text: "Afternoon light shows every streak. Add interior glass to a deep cleaning and ask us to do the sills and tracks at the same time." },
        { h3: "Hardwood and stone", text: "Original hardwood and natural stone need barely damp mops and neutral cleaners. Tell us what’s original and what’s been refinished." },
        { h3: "Helping a parent at home", text: "If you’re arranging cleaning for a parent, we can set up the details with you and follow the routine they’re used to." },
      ],
    },
    why: {
      h2: "Why Millbrae Families Call Us",
      body: [
        "It comes down to trust. You’re letting people into a home you’ve had for years. Our employees are vetted and trained, many have been with us for a long time, and the owner answers for the work.",
      ],
    },
    cost: {
      h2: "What Does House Cleaning Cost in Millbrae?",
      body: [
        "We price each home on its own. A three-bedroom on a regular schedule takes less time per visit than the same house cleaned once a year. Tell us the number of bedrooms and bathrooms and we’ll give you a free quote.",
      ],
    },
    reviews: { h2: "From Our Customers", lead: "Two people who booked a one-time cleaning.", keys: ["angeli", "tammi"] },
    faqs: [
      { q: "Can I set up cleaning for a family member?", a: "Yes. You can handle the scheduling and questions, and we’ll clean at their address." },
      { q: "Do you bring your own supplies?", a: "Yes, we bring the major supplies. If there’s a product your family has always used on a certain floor or counter, leave it out for us." },
      { q: "Do you clean offices in Millbrae?", a: "Yes. We clean offices, shops and apartment buildings as well as homes. See [commercial cleaning](/services/commercial-cleaning/)." },
    ],
    nearby: ["san-bruno-ca", "south-san-francisco-ca"],
    cta: { h2: "Request Your Millbrae Cleaning Quote", text: "Bedrooms, bathrooms and your preferred schedule are all we need to begin." },
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const areaPath = (slug: string) => `/service-areas/${slug}/`;
