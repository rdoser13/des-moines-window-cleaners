export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string; // for stacked location-page H2s
  icon: string; // inline SVG path data
  cardBlurb: string; // 2 sentences for homepage/services cards
  metaTitle: string;
  metaDescription: string;
  heroSubhead: string;
  heroImage: string;
  heroAlt: string;
  whatIs: string[]; // paragraphs
  signs: string[]; // bullets
  process: string[]; // numbered steps
  pricing: string; // honest range paragraph
  pricingFactors: string[];
  faqs: ServiceFAQ[];
  // 1-paragraph version used on location pages, written so a city name can be appended.
  locationBlurb: string;
}

// Simple line-icon path data (24x24 viewBox), navy stroke set in CSS.
const ICONS = {
  window: 'M3 3h18v18H3zM12 3v18M3 12h18',
  building: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3M3 21h18',
  spray: 'M14 4h3v4h-3zM14 6h5M9 8h5v12a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2zM7 4l1 2M5 7l2 1M5 11h2',
  gutter: 'M3 7h18v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM7 12v6M12 12v6M17 12v6',
  screen: 'M4 4h16v16H4zM4 8h16M4 12h16M4 16h16M8 4v16M12 4v16M16 4v16',
};

export const services: Service[] = [
  {
    slug: 'residential-window-cleaning',
    name: 'Residential Window Cleaning',
    shortName: 'Residential Window Cleaning',
    icon: ICONS.window,
    cardBlurb:
      'Clean, streak-free windows inside and out for homes across the Des Moines metro. We work carefully around your landscaping, siding, and screens.',
    metaTitle: 'Residential Window Cleaning Des Moines | DMWC',
    metaDescription:
      'Residential window cleaning in Des Moines and the surrounding metro. Family-owned, licensed, and insured. Streak-free results. Call (515) 314-2280 for a free quote.',
    heroSubhead: 'Streak-free interior and exterior window cleaning for homes across the Des Moines metro.',
    heroImage: '/images/residential-window-cleaning-des-moines-ladder.jpg',
    heroAlt: 'Residential window cleaning in Des Moines, crew on a ladder cleaning second-story windows',
    whatIs: [
      'Residential window cleaning is the careful washing of the glass, frames, sills, and screens on your home, inside and out. Over a Des Moines year, windows collect pollen in spring, dust and storm spray in summer, and hard-water spotting that builds up season after season. Cleaning them restores the clear view and lets more natural light into your home.',
      'We clean homes of every size, from single-story ranch houses to two-story homes with hard-to-reach windows. We use professional squeegees, purified water, and water-fed poles for upper floors so we can reach high glass safely without leaning ladders against your siding or gutters.',
    ],
    signs: [
      'Hard-water spots or mineral streaks that no longer wipe off',
      'A film or haze that dulls the view even after you clean them yourself',
      'Pollen, dust, or cobwebs built up in the corners and tracks',
      'Second-story or hard-to-reach windows you cannot safely clean',
      'You are listing your home and want it to show its best',
      'Windows have not been professionally cleaned in over a year',
    ],
    process: [
      'We confirm the number of windows and any hard-to-reach glass, then give you a clear, no-pressure quote.',
      'We protect your landscaping and interior floors before we start.',
      'We clean the glass, frames, sills, and tracks, and wipe down screens.',
      'We use water-fed poles or ladders for upper-floor windows, working carefully around siding and gutters.',
      'We do a final walk-around with you so you can see the streak-free results before we leave.',
    ],
    pricing:
      'Most residential window cleaning jobs in the Des Moines metro start around $150 to $300, depending on the number of windows, the number of stories, and whether you want interior, exterior, or both. We give you the full price up front before any work begins, so there are no surprises.',
    pricingFactors: [
      'Number of windows and panes',
      'Single-story vs. two-story home',
      'Interior, exterior, or both',
      'Screen and track cleaning add-ons',
      'How long since the last professional cleaning',
    ],
    faqs: [
      {
        q: 'How often should I have my home windows cleaned?',
        a: 'Most Des Moines homeowners have their windows cleaned once or twice a year. Spring and fall are the most popular, since they clear away winter grime and summer pollen.',
      },
      {
        q: 'Do you clean both the inside and outside of the windows?',
        a: 'Yes. We clean interior glass, exterior glass, or both. Most customers choose both for the clearest results, but we are happy to do exterior only if that is what you need.',
      },
      {
        q: 'Will you move my furniture or remove screens?',
        a: 'We remove and reinstall screens as part of interior cleaning, and we will move small items near the windows. We ask that you clear breakable or valuable items beforehand.',
      },
      {
        q: 'Are you licensed and insured?',
        a: 'Yes. Des Moines Window Cleaners is fully licensed and insured, so your home and our crew are protected on every job.',
      },
    ],
    locationBlurb:
      'We clean interior and exterior home windows, screens, sills, and tracks for a streak-free finish, using water-fed poles for upper-story glass',
  },
  {
    slug: 'commercial-window-cleaning',
    name: 'Commercial Window Cleaning',
    shortName: 'Commercial Window Cleaning',
    icon: ICONS.building,
    cardBlurb:
      'Reliable, scheduled window cleaning for offices, storefronts, and multi-story buildings across Des Moines. We work around your business hours.',
    metaTitle: 'Commercial Window Cleaning Des Moines | DMWC',
    metaDescription:
      'Commercial window cleaning in Des Moines for offices, storefronts, and buildings. Scheduled service, licensed and insured. Call (515) 314-2280 for a free quote.',
    heroSubhead: 'Scheduled, reliable window cleaning for offices, storefronts, and buildings across Des Moines.',
    heroImage: '/images/commercial-window-cleaning-downtown-des-moines-skyline.jpg',
    heroAlt: 'Commercial window cleaning on a downtown Des Moines building with the city skyline behind',
    whatIs: [
      'Commercial window cleaning keeps the glass on your storefront, office, or building clear, bright, and presentable to customers. First impressions matter, and clean windows tell visitors that your business pays attention to detail. Smudged or filmy glass does the opposite.',
      'We serve offices, retail storefronts, restaurants, medical buildings, and multi-story properties throughout the Des Moines metro. We build a cleaning schedule around your needs, whether that is weekly storefront cleaning or a quarterly full-building service, and we work around your business hours so we do not interrupt your day.',
    ],
    signs: [
      'Customer-facing glass with fingerprints, smudges, or film',
      'Hard-water spotting from sprinklers on lower windows',
      'Construction dust or signage residue after a remodel',
      'High glass your staff cannot safely reach',
      'You want a consistent, scheduled cleaning instead of one-off jobs',
      'A property or office building you want kept presentable year-round',
    ],
    process: [
      'We walk the property with you and confirm the scope, glass count, and access points.',
      'We propose a cleaning schedule that fits your business and budget.',
      'We clean during hours that work for you, including early mornings if needed.',
      'We use professional equipment and water-fed poles for upper-story glass.',
      'We provide a consistent crew so you get the same reliable service every visit.',
    ],
    pricing:
      'Commercial window cleaning is priced by the size of the building, the number of windows, the access required, and how often you want service. Many storefronts start around $75 to $150 per visit, while larger buildings are quoted on site. Ongoing schedules often cost less per visit than one-off cleanings. We give you a clear quote before any work starts.',
    pricingFactors: [
      'Building size and number of windows',
      'Ground-level vs. multi-story access',
      'Frequency (weekly, monthly, quarterly)',
      'Interior, exterior, or both',
      'Any specialty glass or hard-to-reach areas',
    ],
    faqs: [
      {
        q: 'Can you clean our windows outside of business hours?',
        a: 'Yes. We work early mornings, after hours, or on a schedule that fits your operation so we never interrupt your customers or staff.',
      },
      {
        q: 'Do you offer recurring commercial cleaning schedules?',
        a: 'Yes. Most commercial clients set up weekly, monthly, or quarterly service. A recurring schedule keeps your glass consistently clean and usually costs less per visit.',
      },
      {
        q: 'Can you reach high windows on a multi-story building?',
        a: 'Yes. We use water-fed poles and the right equipment to safely reach upper-story glass on most metro buildings. We assess access during the on-site quote.',
      },
      {
        q: 'Are you insured for commercial properties?',
        a: 'Yes. We are fully licensed and insured, and we are happy to provide proof of insurance for your property management records.',
      },
    ],
    locationBlurb:
      'We clean storefronts, office glass, and multi-story buildings on a schedule that works around your business hours',
  },
  {
    slug: 'pressure-washing',
    name: 'Pressure Washing',
    shortName: 'Pressure Washing',
    icon: ICONS.spray,
    cardBlurb:
      'Soft washing and pressure washing for siding, driveways, patios, and walkways. We lift dirt, mildew, and grime without damaging your surfaces.',
    metaTitle: 'Pressure Washing Des Moines | DMWC',
    metaDescription:
      'Pressure washing in Des Moines for siding, driveways, patios, and walkways. Family-owned, licensed, and insured. Call (515) 314-2280 for a free quote.',
    heroSubhead: 'Pressure washing and soft washing for siding, driveways, patios, and walkways across the metro.',
    heroImage: '/images/pressure-washing-des-moines-house-siding.jpg',
    heroAlt: 'Pressure washing a house exterior in Des Moines, removing dirt and mildew from the siding',
    whatIs: [
      'Pressure washing uses pressurized water to lift dirt, mildew, algae, and grime off the hard surfaces around your property. In the Des Moines climate, siding and concrete pick up green algae on the shaded north side, road salt and grime over winter, and pollen in spring. A wash brings the surface back to its original color.',
      'We match the method to the surface. Hard surfaces like concrete driveways and patios take a higher-pressure wash, while siding, stucco, and softer surfaces get a gentler soft-wash approach that cleans without forcing water behind the material. That protects your home while still getting it clean.',
    ],
    signs: [
      'Green algae or black streaking on siding, especially the shaded side',
      'A driveway or patio that has darkened or stained over time',
      'Mildew or grime on a deck, fence, or walkway',
      'Cobwebs and dirt collecting along the foundation and eaves',
      'You are preparing to sell or repaint',
      'General buildup after winter or a long stretch without cleaning',
    ],
    process: [
      'We inspect the surfaces and identify the right pressure and cleaning solution for each.',
      'We protect plants, outlets, and nearby surfaces before we begin.',
      'We soft-wash siding and delicate surfaces, and pressure-wash concrete and hardscapes.',
      'We rinse thoroughly so no residue or cleaning solution is left behind.',
      'We do a final walk-through so you can see the difference before we pack up.',
    ],
    pricing:
      'Pressure washing in the Des Moines metro is priced by the square footage and the type of surface. Driveways and patios often start around $100 to $250, and full house soft-washing typically runs $250 to $500 depending on size. We quote each job after seeing the surfaces so the price is accurate and honest.',
    pricingFactors: [
      'Square footage of the surface',
      'Surface type (siding, concrete, deck, brick)',
      'Level of buildup, algae, or staining',
      'Soft wash vs. high-pressure wash',
      'Number of surfaces in one visit',
    ],
    faqs: [
      {
        q: 'Will pressure washing damage my siding?',
        a: 'Not when it is done correctly. We soft-wash siding, stucco, and other delicate surfaces at a lower pressure that cleans without driving water behind the material. Concrete and hardscapes take a higher pressure safely.',
      },
      {
        q: 'Can you remove green algae and black streaks?',
        a: 'Yes. Those are some of the most common issues we treat in the metro. We use the right cleaning solution to break them down so they rinse away and stay gone longer.',
      },
      {
        q: 'Do you pressure wash driveways and patios too?',
        a: 'Yes. We clean driveways, patios, walkways, decks, and other hard surfaces, often in the same visit as siding so you only book once.',
      },
      {
        q: 'Is the cleaning solution safe for my plants and pets?',
        a: 'We protect landscaping before we start and rinse thoroughly afterward. The solutions we use are applied carefully and safely around your property.',
      },
    ],
    locationBlurb:
      'We soft-wash siding and pressure-wash driveways, patios, and walkways to lift algae, mildew, and grime safely',
  },
  {
    slug: 'gutter-cleaning',
    name: 'Gutter Cleaning',
    shortName: 'Gutter Cleaning',
    icon: ICONS.gutter,
    cardBlurb:
      'We clear leaves, debris, and buildup from your gutters and downspouts so water flows away from your home, not into it.',
    metaTitle: 'Gutter Cleaning Des Moines | DMWC',
    metaDescription:
      'Gutter cleaning in Des Moines to keep water flowing and protect your home. Licensed and insured, family-owned. Call (515) 314-2280 for a free quote.',
    heroSubhead: 'Clean, free-flowing gutters and downspouts to protect your home across the Des Moines metro.',
    heroImage: '/images/exterior-window-cleaning-des-moines-water-fed-pole.jpg',
    heroAlt: 'Exterior cleaning of a Des Moines home with a water-fed pole, reaching upper windows and gutters',
    whatIs: [
      'Gutter cleaning is the removal of leaves, seeds, shingle grit, and debris from your gutters and downspouts. When gutters clog, water spills over the side and pools next to your foundation, which can lead to basement leaks, fascia rot, and ice dams in a Des Moines winter. Clean gutters move water where it belongs.',
      'We clear the gutters by hand and flush the downspouts to confirm they drain freely. We bag the debris and haul it away, and we check for loose hangers or sections that are pulling away so you know about small problems before they become expensive ones.',
    ],
    signs: [
      'Water spilling over the gutter edge during rain',
      'Plants or seedlings growing out of the gutters',
      'Sagging gutters or sections pulling away from the fascia',
      'Staining or peeling paint on the siding below the gutters',
      'Pooling water near the foundation after storms',
      'It has been a year or more, or you have large trees nearby',
    ],
    process: [
      'We inspect the gutters and downspouts and note any damage.',
      'We remove leaves, debris, and buildup by hand and bag it.',
      'We flush the downspouts to confirm they drain freely.',
      'We haul away all the debris so nothing is left in your yard.',
      'We let you know if we spot loose hangers or sections that need repair.',
    ],
    pricing:
      'Gutter cleaning in the Des Moines metro typically starts around $100 to $200 for a single-story home and a bit more for two-story homes or properties with heavy tree cover. We quote the job based on the size of your home and how much buildup there is.',
    pricingFactors: [
      'Single-story vs. two-story home',
      'Linear feet of gutters',
      'Amount of debris and buildup',
      'Number of downspouts',
      'Nearby trees and how often they shed',
    ],
    faqs: [
      {
        q: 'How often should gutters be cleaned in Des Moines?',
        a: 'Most homes need gutter cleaning twice a year, in late spring and again in late fall after the leaves drop. Homes with many trees nearby may need it more often.',
      },
      {
        q: 'Do you haul away the debris?',
        a: 'Yes. We bag everything we remove and take it with us, so you are not left with a pile of wet leaves in your yard.',
      },
      {
        q: 'Will you tell me if my gutters need repair?',
        a: 'Yes. While we clean, we check for loose hangers, sagging sections, and separated seams, and we let you know so small issues do not turn into water damage.',
      },
      {
        q: 'Can you clean gutters and windows in the same visit?',
        a: 'Yes. Many homeowners bundle gutter cleaning with window or exterior cleaning so they only schedule one visit. Just let us know when you request your quote.',
      },
    ],
    locationBlurb:
      'We clear leaves and debris from gutters and downspouts and flush them to keep water flowing away from your home',
  },
  {
    slug: 'screen-cleaning',
    name: 'Screen Cleaning',
    shortName: 'Screen Cleaning',
    icon: ICONS.screen,
    cardBlurb:
      'We remove, wash, and reinstall your window screens so they look clear and let in fresh air and light. A perfect add-on to window cleaning.',
    metaTitle: 'Window Screen Cleaning Des Moines | DMWC',
    metaDescription:
      'Window screen cleaning in Des Moines. We remove, wash, and reinstall your screens for clear views and fresh air. Call (515) 314-2280 for a free quote.',
    heroSubhead: 'We remove, wash, and reinstall your window screens for clear views and fresh air.',
    heroImage: '/images/window-cleaning-des-moines-residential-crew.jpg',
    heroAlt: 'Des Moines window cleaning crew cleaning glass and screens on a residential home',
    whatIs: [
      'Screen cleaning is the careful removal, washing, and reinstallation of the screens on your windows and doors. Screens trap pollen, dust, and grime that builds up over the seasons in Des Moines, and that buildup dulls your view, blocks light, and carries dust indoors every time you open a window.',
      'We take the screens out, wash them with the right solution to lift dirt without tearing the mesh, let them dry, and reinstall them in the correct windows. It is the perfect add-on to a window cleaning, since clean glass behind a dirty screen still looks hazy from inside.',
    ],
    signs: [
      'Screens look gray, dusty, or hazy when you look through them',
      'Dust comes inside whenever you open a window',
      'You can see pollen or grime caked into the mesh',
      'Your view still looks dull even after the glass is cleaned',
      'Screens have not been washed in over a year',
      'You are having your windows cleaned and want the full clear-view result',
    ],
    process: [
      'We carefully remove each screen and keep track of which window it belongs to.',
      'We wash the mesh and frame with a solution that lifts dirt without damaging it.',
      'We rinse and let the screens dry fully.',
      'We reinstall each screen in its correct window.',
      'We pair it with your window cleaning so the whole view is clear, inside and out.',
    ],
    pricing:
      'Screen cleaning is usually priced as a per-screen add-on, often $3 to $6 per screen, and most homeowners add it to a window cleaning visit. We will include it in your window cleaning quote so you can see the full price before deciding.',
    pricingFactors: [
      'Number of screens',
      'Screen size (standard vs. large or specialty)',
      'Whether it is bundled with window cleaning',
      'Condition of the screens',
    ],
    faqs: [
      {
        q: 'Can you clean screens without cleaning the windows?',
        a: 'Yes, though most customers do both together. Clean glass behind a dirty screen still looks hazy, so the two go hand in hand for the clearest result.',
      },
      {
        q: 'Will washing damage my screens?',
        a: 'No. We use a gentle solution and the right technique to lift dirt without stretching or tearing the mesh. If we spot a screen that is already torn, we will point it out.',
      },
      {
        q: 'Do you put the screens back in the right windows?',
        a: 'Yes. We keep track of which screen belongs to which window and reinstall each one in its proper place.',
      },
      {
        q: 'How much does screen cleaning cost?',
        a: 'Screen cleaning is usually a small per-screen add-on to a window cleaning visit. We include it in your quote so you see the full price up front.',
      },
    ],
    locationBlurb:
      'We remove, wash, and reinstall your window screens so the whole view is clear and fresh air flows freely',
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
