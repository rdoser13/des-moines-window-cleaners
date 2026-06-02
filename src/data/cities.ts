export interface City {
  slug: string;
  name: string;
  // Two unique intro paragraphs that demonstrate real local knowledge (the ~60% unique content).
  intro: string[];
  // Named neighborhoods / areas (factual, well-known).
  neighborhoods: string[];
  // One verifiable local-credibility sentence (no fabricated specifics).
  localNote: string;
  heroImage: string;
  heroAlt: string;
}

// Primary cities that get dedicated pages. Remaining metro cities are listed on /service-area.
export const cities: City[] = [
  {
    slug: 'des-moines',
    name: 'Des Moines',
    intro: [
      'Des Moines is the heart of the metro and home to a wide mix of properties, from historic homes in neighborhoods like Sherman Hill and Beaverdale to downtown offices, storefronts, and the high-rise glass along the river. Each of those calls for a different approach, and we have cleaned all of them. A 1920s home in Beaverdale has different windows than a glass storefront on Court Avenue, and we treat each one accordingly.',
      'The Iowa weather puts windows and exteriors through a lot. Spring brings heavy pollen, summer storms throw grit and hard-water spray, and winter leaves salt and grime behind. That cycle means Des Moines windows and siding pick up buildup faster than many people expect, and a professional cleaning once or twice a year keeps your home or business looking its best through every season.',
    ],
    neighborhoods: ['Beaverdale', 'Sherman Hill', 'Downtown / Court Avenue', 'East Village', 'Highland Park', 'South of Grand', 'Drake neighborhood', 'Ingersoll'],
    localNote: 'We serve homes and businesses across all of Des Moines, from the historic neighborhoods to the downtown core along the Des Moines River.',
    heroImage: '/images/commercial-window-cleaning-downtown-des-moines-skyline.jpg',
    heroAlt: 'Window cleaning in downtown Des Moines with the city skyline and state capitol in view',
  },
  {
    slug: 'west-des-moines',
    name: 'West Des Moines',
    intro: [
      'West Des Moines blends established neighborhoods with newer development, from the historic Valley Junction district to the growing homes and offices out toward Jordan Creek. We clean windows for both ends of that spectrum, the older homes near Valley Junction and the larger, newer homes and commercial buildings on the west side near the Jordan Creek Town Center area.',
      'Many West Des Moines homes feature large windows, two-story great rooms, and plenty of glass meant to take in the light. That glass looks stunning when it is clean and noticeably dull when it is not. We use water-fed poles to reach the high windows safely and bring back the clear, bright view those homes were designed around.',
    ],
    neighborhoods: ['Valley Junction', 'Jordan Creek', 'Glen Oaks', 'Country Club', 'Fox Run', 'Raccoon River area'],
    localNote: 'We serve homes and businesses throughout West Des Moines, from Valley Junction to the Jordan Creek area.',
    heroImage: '/images/clean-home-exterior-des-moines-window-cleaners.jpg',
    heroAlt: 'Clean home exterior with bright windows in West Des Moines',
  },
  {
    slug: 'ankeny',
    name: 'Ankeny',
    intro: [
      'Ankeny is one of the fastest-growing communities in Iowa, and that shows in its neighborhoods. Much of the city is newer construction with big windows, modern siding, and plenty of glass, especially in the developments around Prairie Trail and the areas near the DMACC campus. New homes still need regular cleaning, since construction dust, sprinkler spotting, and seasonal pollen build up just as quickly on new glass as old.',
      'With so many young families and new homes, Ankeny is a community that takes pride in how its properties look. We help homeowners keep their windows, siding, and gutters clean through the seasons, and we work around the busy schedules that come with a growing suburb.',
    ],
    neighborhoods: ['Prairie Trail', 'Deer Creek', 'Otter Creek', 'Briarwood', 'Crocker', 'Uptown Ankeny'],
    localNote: 'We serve the many newer neighborhoods across Ankeny, including the Prairie Trail area and uptown.',
    heroImage: '/images/residential-window-cleaning-des-moines-ladder.jpg',
    heroAlt: 'Residential window cleaning on a two-story home in Ankeny',
  },
  {
    slug: 'urbandale',
    name: 'Urbandale',
    intro: [
      'Urbandale stretches across a long, established part of the metro, with mature neighborhoods, tree-lined streets, and a healthy mix of homes and businesses along Douglas Avenue and the Hickman corridor. Those mature trees are great for shade but tough on gutters and siding, dropping leaves and seeds that clog gutters and leaving algae on the shaded north sides of homes.',
      'We clean windows, gutters, and exteriors for Urbandale homes and businesses, and we pay attention to the issues that come with established, tree-heavy neighborhoods. Clearing the gutters before winter and washing the algae off shaded siding are two of the most common things we handle here.',
    ],
    neighborhoods: ['Walnut Creek', 'Aurora Heights', 'Rolling Green', 'Northglenn', 'Hickman corridor', 'Douglas Avenue area'],
    localNote: 'We serve homes and businesses throughout Urbandale, including the established neighborhoods along Douglas Avenue and Hickman.',
    heroImage: '/images/exterior-window-cleaning-des-moines-water-fed-pole.jpg',
    heroAlt: 'Exterior window and gutter cleaning on a home in Urbandale',
  },
  {
    slug: 'clive',
    name: 'Clive',
    intro: [
      'Clive runs as a narrow community along the Clive Greenbelt and Walnut Creek, with quiet residential neighborhoods and the trail system that gives the city its character. Homes here are often surrounded by mature trees and greenery, which is beautiful but means gutters fill quickly and shaded windows and siding pick up algae and grime.',
      'We help Clive homeowners keep their windows clear and their exteriors clean despite all that tree cover. Whether it is a routine window cleaning, a fall gutter clear-out before the leaves pile up, or a soft wash to take the green off the siding, we handle the upkeep that comes with living along the greenbelt.',
    ],
    neighborhoods: ['Clive Greenbelt', 'Country Club Glen', 'Woodland Hills', 'Berkshire', 'Walnut Creek area'],
    localNote: 'We serve homes throughout Clive, including the neighborhoods along the Clive Greenbelt and Walnut Creek.',
    heroImage: '/images/clean-home-exterior-des-moines-window-cleaners.jpg',
    heroAlt: 'Clean residential home exterior with bright windows in Clive',
  },
  {
    slug: 'waukee',
    name: 'Waukee',
    intro: [
      'Waukee sits on the far west edge of the metro along the Raccoon River valley, and it has become one of the area\'s premier spots for larger custom homes. Many Waukee houses feature dramatic two-story entryways, walls of windows, and high gables that are beautiful but hard to reach safely from a ladder. That is exactly the kind of glass our water-fed poles are built for.',
      'The mixed-use Kettlestone district has also brought new retail, restaurants, and office space to Waukee, so we clean both the high residential glass and the customer-facing storefront windows that local businesses depend on. As the community keeps building, we keep its windows clear.',
    ],
    neighborhoods: ['Kettlestone', 'Fox Creek', 'The Village at Sugar Creek', 'Glynn Village', 'Downtown Waukee'],
    localNote: 'We serve the growing neighborhoods across Waukee, including the Kettlestone development and downtown.',
    heroImage: '/images/residential-window-cleaning-des-moines-ladder.jpg',
    heroAlt: 'Residential window cleaning on a new two-story home in Waukee',
  },
  {
    slug: 'johnston',
    name: 'Johnston',
    intro: [
      'Johnston sits on the north side of the metro along Beaver Creek and the Saylorville area, with established neighborhoods, newer developments, and a strong residential feel. Many Johnston homes back up to green space and water, which means more tree debris in the gutters and more algae on the shaded sides of homes near the creek and lake.',
      'We clean windows, gutters, and exteriors for Johnston homeowners, with attention to the buildup that comes from living near so much green space and water. A regular cleaning keeps your glass clear and your gutters flowing, especially heading into the Iowa winter.',
    ],
    neighborhoods: ['Beaver Creek', 'Green Meadows', 'Crown Pointe', 'Hyde Park', 'Saylorville area'],
    localNote: 'We serve homes throughout Johnston, including the neighborhoods near Beaver Creek and the Saylorville area.',
    heroImage: '/images/exterior-window-cleaning-des-moines-water-fed-pole.jpg',
    heroAlt: 'Exterior cleaning on a home in Johnston near green space',
  },
  {
    slug: 'altoona',
    name: 'Altoona',
    intro: [
      'Altoona sits on the east side of the metro and has grown quickly around attractions like Adventureland and the Outlets of Des Moines, along with steady residential development. The mix of busy commercial corridors and growing neighborhoods means we clean everything from storefront glass to two-story family homes here.',
      'We help Altoona homeowners and businesses keep their windows and exteriors clean through every season. The same Iowa weather cycle of pollen, storms, and winter salt that hits the rest of the metro hits Altoona too, and a professional cleaning keeps both homes and commercial properties looking their best.',
    ],
    neighborhoods: ['Adventureland area', 'Prairie Ridge', 'Brooks Crossing', 'Shadow Creek', 'Downtown Altoona'],
    localNote: 'We serve homes and businesses across Altoona, from the commercial corridors to the growing residential neighborhoods.',
    heroImage: '/images/storefront-window-cleaning-des-moines-office.jpg',
    heroAlt: 'Storefront and commercial window cleaning in Altoona',
  },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

// Additional metro cities served but without dedicated pages (listed on /service-area).
export const additionalCities = ['Pleasant Hill', 'Norwalk', 'Grimes', 'Windsor Heights'];

// Full service-area list for footer + schema.
export const allServiceAreaCities = [...cities.map((c) => c.name), ...additionalCities];
