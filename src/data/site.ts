// Single source of truth for NAP + brand. Keep byte-for-byte consistent everywhere (Phase 4 NAP rule).
export const site = {
  name: 'Des Moines Window Cleaners',
  legalName: 'Des Moines Window Cleaners',
  domain: 'https://desmoineswindowcleaners.com',
  // Phone in two formats: display + E.164 for tel: links and schema.
  phoneDisplay: '(515) 314-2280',
  phoneE164: '+15153142280',
  email: 'contact@desmoineswindowcleaners.com',
  tagline: 'Clear windows. Local service. Work you can trust.',
  metroName: 'Des Moines metro area',
  primaryCity: 'Des Moines',
  state: 'Iowa',
  stateAbbr: 'IA',
  yearsInBusiness: 5,
  // [CONFIRM] Hours assumed; correct if needed.
  hoursDisplay: 'Mon-Fri 8:00 AM - 5:00 PM | Sat by appointment',
  hoursSchema: 'Mo-Fr 08:00-17:00',
  priceRange: '$$',
  // Brand colors (from brand guide)
  colors: {
    navy: '#0D2B4D',
    aqua: '#27B4E6',
    aquaHover: '#1599C9',
    navyDeep: '#071D33',
    skyBlue: '#EAF8FD',
    mistGray: '#F5F7F8',
    slate: '#5F6B76',
    lightGray: '#D9D9D9',
  },
  // Web3Forms access key. Replace placeholder with a real free key from https://web3forms.com before launch.
  web3formsKey: 'YOUR-WEB3FORMS-ACCESS-KEY',
  trustPoints: [
    'Family-Owned',
    '5 Years in Business',
    'Licensed & Insured',
    'Des Moines Metro',
  ],
};
