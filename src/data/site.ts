// src/data/site.ts
// Single source of truth for copy, contact details and sector content.
// Contact details come from the client's own 2025 product catalogue.

export const company = {
  name: 'Adekolme Nigeria Limited',
  short: 'Adekolme',
  phone: '+234 703 766 2660',
  phoneRaw: '+2347037662660',
  emailSales: 'sales@adekolme.com',
  emailInfo: 'info@adekolme.com',
  addressLines: ['HFP Eastline Complex, Block D2, Office 371', 'Lekki-Epe Expressway, opposite Abraham Adesanya', 'Ajah, Lagos, Nigeria'],
  address: 'HFP Eastline Complex, Block D2, Office 371, Lekki-Epe Expressway, opposite Abraham Adesanya, Ajah, Lagos, Nigeria',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=HFP+Eastline+Complex+Lekki-Epe+Expressway+Ajah+Lagos',
  catalogue: '/media/Adekolme-Product-Catalogue-2025.pdf',
  year: 2026,
};

export const partner = {
  name: 'Yebotech Smart Living Solutions',
  line: 'Engineered by Yebotech Smart Living Solutions. Supplied, installed and supported in Nigeria by Adekolme.',
};

export const hero = {
  headline: ['Technology', 'for', 'the', 'sectors', 'Nigeria', 'runs', 'on.'],
  em: ['runs', 'on.'],
  sub: 'Smart locks, access control and the systems behind them. One integrated technology partner, based in Lagos.',
  primary: 'Talk to Adekolme',
  secondary: 'Explore products',
};

export type Sector = {
  id: string;
  name: string;
  icon: string;
  line: string;
  challenge: string;
  supply: string;
  span: string;
  products: string[]; // product slugs most relevant to the sector
};

export const sectors: Sector[] = [
  {
    id: 'telecoms',
    name: 'Telecommunications',
    icon: 'ph:cell-tower-light',
    line: 'Technology for the sites and networks that keep Nigeria connected.',
    challenge: 'Remote sites are hard to reach, expensive to visit and costly when something goes wrong. Every visit by a technician or contractor has to be authorised and recorded.',
    supply: 'Smart keys and locks for towers, shelters and cabinets, with offline activation for engineers who arrive where there is no signal.',
    span: 'span-7',
    products: ['gen-2-smart-key', 'activation-plug', 'padlock-55-closed', 'padlock-shroud'],
  },
  {
    id: 'banking',
    name: 'Banking and finance',
    icon: 'ph:bank-light',
    line: 'Secure, auditable technology for branches and back offices.',
    challenge: 'Every door, cabinet and server room has to be controlled, and every entry accounted for when auditors ask.',
    supply: 'Managed access with a full record of who opened what, where and when, from cabinet locks to cylinder locks on interior doors.',
    span: 'span-5',
    products: ['gen-2-smart-key', 'euro-double', 'camlock-indoor', 'cabinet-drawer-lock'],
  },
  {
    id: 'oil-gas',
    name: 'Oil and gas',
    icon: 'ph:flame-light',
    line: 'Access and asset control for sites where the rules are strict.',
    challenge: 'Restricted areas, contractors on rotation, harsh weather and audits that expect proof.',
    supply: 'Weatherproof, corrosion resistant padlocks and key switches that only open for the people and times you have authorised.',
    span: 'span-5',
    products: ['padlock-submariner', 'padlock-80', 'key-switch', 'puck-lock'],
  },
  {
    id: 'facilities',
    name: 'Facility management',
    icon: 'ph:buildings-light',
    line: 'One system for every door you look after.',
    challenge: 'Lost keys, tenant turnover, contractors and no clear record of who entered where.',
    supply: 'Smart keys and locks managed from one platform. Revoke a lost key in minutes instead of rekeying a building.',
    span: 'span-7',
    products: ['gen-2-smart-key', 'euro-thumbturn', 'camlock-outdoor', 'patrol-checkpoint'],
  },
  {
    id: 'retail',
    name: 'Retail stores',
    icon: 'ph:storefront-light',
    line: 'The same standard across every branch.',
    challenge: 'Staff access, stock rooms, cash points and many locations to keep consistent.',
    supply: 'Access you can roll out store by store and control from one place, with audit trails for every key.',
    span: 'span-7',
    products: ['euro-single', 'cabinet-drawer-lock', 'push-lock', 'gen-1-5-smart-key'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: 'ph:truck-light',
    line: 'Secure depots and controlled movement.',
    challenge: 'Yards, depots, containers and cargo that need to be protected and accounted for, often far from a network.',
    supply: 'Padlocks and activation units that let a driver’s key be activated on arrival at a drop off, with no signal needed.',
    span: 'span-5',
    products: ['activation-plug', 'padlock-45-weatherproof', 'padlock-composite', 'padlock-50'],
  },
];

export const statement = 'Global technology. Local expertise. Delivered by one partner who answers to you.';

export const keyFeatures = [
  { icon: 'ph:fingerprint-light', title: 'Every use on record', text: 'Know who opened what, where and when. Each key keeps its own audit trail.' },
  { icon: 'ph:wifi-slash-light', title: 'Works offline', text: 'Keys are activated and verified on site without a signal. Built for remote towers and depots.' },
  { icon: 'ph:lock-key-light', title: 'Encrypted end to end', text: 'Lock and key talk to each other through electro-inductive contact with encryption on every exchange.' },
  { icon: 'ph:battery-empty-light', title: 'No batteries in the lock', text: 'The key powers the lock. Nothing to replace in the field and nothing to run flat.' },
];

export const services = [
  {
    id: 'design',
    icon: 'ph:blueprint-light',
    title: 'System design',
    text: 'We walk your sites, learn how people and keys move through them, and design an access plan around that. You get a clear scope, the right products and a rollout order before anything is bought.',
  },
  {
    id: 'supply',
    icon: 'ph:package-light',
    title: 'Product supply',
    text: 'Smart keys, plugs, camlocks, cylinders, padlocks, activation units and sync stations, supplied from our range. Lead times apply and are confirmed in every quotation.',
  },
  {
    id: 'installation',
    icon: 'ph:wrench-light',
    title: 'Installation',
    text: 'Our team fits locks and hardware on site, to your timetable, and keeps disruption to your operation low.',
  },
  {
    id: 'commissioning',
    icon: 'ph:seal-check-light',
    title: 'Commissioning',
    text: 'We set up the management platform, register keys, assign permissions and test every point before handover.',
  },
  {
    id: 'training',
    icon: 'ph:chalkboard-teacher-light',
    title: 'Training',
    text: 'Your administrators and field staff learn how to issue, activate, sync and revoke keys, so the system runs without us in the room.',
  },
  {
    id: 'support',
    icon: 'ph:headset-light',
    title: 'After sales support',
    text: 'When something needs attention, you call a Lagos team that knows your installation. Padlocks carry a one year warranty.',
  },
];

export const process = [
  { title: 'Survey', text: 'We visit, ask questions and map the doors, cabinets and gates that matter.' },
  { title: 'Design', text: 'A written access plan: what goes where, who holds which key, how it is managed.' },
  { title: 'Supply', text: 'Products ordered and delivered. Lead times confirmed up front.' },
  { title: 'Install and commission', text: 'Hardware fitted, platform configured, every point tested.' },
  { title: 'Train and hand over', text: 'Your team is trained and the system is yours to run.' },
  { title: 'Support', text: 'We stay available for service, additions and audits.' },
];

export const about = {
  intro:
    'Adekolme Nigeria Limited is a Nigerian engineering and technology solutions company specialising in smart security, asset accountability and intelligent access control.',
  body: [
    'We help organisations protect critical assets, run more efficiently and hold people accountable, using technology that works in the conditions Nigerian sites actually present: remote locations, heat, rain, power cuts and weak networks.',
    'Our work covers the whole job. We design the system, supply the products, install and commission them, train your people and look after the installation afterwards. You deal with one company from the first site visit to the last audit.',
    'We work with industrial facilities, commercial buildings, logistics operations, real estate developments and critical infrastructure, from our office in Ajah, Lagos.',
  ],
  principles: [
    { title: 'Accountability first', text: 'A lock that does not record who used it only solves half the problem.' },
    { title: 'Built for the field', text: 'Offline operation, weatherproof hardware and keys that need no battery in the lock.' },
    { title: 'One partner, start to finish', text: 'Design, supply, installation, training and support from one team.' },
  ],
};

export const pillars = [
  { title: 'Global partnerships', text: 'International technology makers, represented in Nigeria.' },
  { title: 'Local expertise', text: 'A Lagos team that knows the sites, the buyers and the conditions.' },
  { title: 'Quality assurance', text: 'Hardware with IP67 rated cores and a one year warranty on padlocks.' },
];

export const zenith = {
  title: 'Zenith Bank, from the air',
  body: 'Zenith Bank is one of the clients we have delivered for in Lagos. This footage was shot by drone at the site.',
  video: '/media/zenith.mp4',
  loop: '/media/zenith-loop.mp4',
  poster: '/media/zenith-poster.jpg',
};

export const cta = {
  title: 'Tell us the sector and the site.',
  text: 'Call or email and we will take it from there.',
};

export const nav = [
  { href: '/products/', label: 'Products' },
  { href: '/sectors/', label: 'Sectors' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/contact/', label: 'Contact' },
];

export const legalNav = [
  { href: '/privacy/', label: 'Privacy' },
  { href: '/terms/', label: 'Terms' },
];
