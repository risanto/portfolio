export type Screen = {
  src: string;
  title: string;
  text: string;
  alt: string;
  soon?: boolean;
};

export type ScreenGallery = {
  /** Borders, dots and badge. Must be 6-digit hex: the carousel appends an alpha suffix. */
  accent: string;
  /** Card background. */
  accentSoft: string;
  /** Background behind the cards. */
  bg: string;
  items: Screen[];
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  detail: string;
  role?: string;
  stack: string[];
  image?: { src: string; alt: string; bg: string };
  /** Phone screens shown as a swipeable carousel instead of the single image. */
  screens?: ScreenGallery;
  metric?: { label: string; value: string; kind: 'add' | 'del' };
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: 'farebud',
    name: 'Web + iOS App — Farebud',
    summary:
      'A travel budget tracker with group expense splitting, built as an installable web app with an iOS app coming soon.',
    detail:
      'Farebud helps travelers track a trip budget across currencies, split expenses with friends, and settle up in the fewest payments. Expenses save on the phone first, so it keeps working offline and syncs later.',
    role: 'Solo Product Manager + Full Stack Developer — wrote the specs and built the app end-to-end, from the Next.js PWA and Supabase backend to the iOS app with a SwiftUI tab bar and home-screen widget.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Capacitor', 'SwiftUI'],
    image: { src: '/img/farebud.png', alt: 'Farebud app screenshots', bg: '#fde8e2' },
    screens: {
      accent: '#e0533d',
      accentSoft: '#fbe5df',
      bg: '#fde8e2',
      items: [
        {
          src: '/img/farebud/budget.webp',
          title: 'Budget your trip',
          text: 'Set your own budget and watch it fill up, by category.',
          alt: 'Farebud trip screen: ฿10,254 spent of a ฿20,000 budget, with a donut chart of spending by category.',
        },
        {
          src: '/img/farebud/balances.webp',
          title: 'Split fare with your buds',
          text: 'Share expenses and see who owes whom, in the fewest payments.',
          alt: 'Farebud balances screen: Cindy pays ฿4,496 and Budi pays ฿1,875 to settle up.',
        },
        {
          src: '/img/farebud/accounts.webp',
          title: 'Know where your money is',
          text: 'Cash, banks, e-wallets and cards, each with its own balance.',
          alt: 'Farebud accounts screen: cash, bank, e-wallet and credit card balances in baht and rupiah.',
        },
        {
          src: '/img/farebud/scan.webp',
          title: 'Scan a receipt, split the bill',
          text: 'Snap the bill and split it item by item. Coming soon.',
          alt: "Preview of Farebud's receipt splitter: a scanned dinner bill with each dish assigned to a friend.",
          soon: true,
        },
      ],
    },
    links: [
      {
        label: 'Live site',
        href: 'https://farebud.vercel.app',
      },
    ],
  },
  {
    slug: 'martonun',
    name: 'iPadOS Installation — Martonun',
    summary:
      'A physical-plus-iPad ulos weaving installation where visitors weave a cloth with a console and see it projected onto fabric.',
    detail:
      'Visitors move a physical console (handle and slider) to weave an ulos cloth on an iPad.',
    role: 'Tech Developer — built the projected cloth display and the four-corner warp on the iPad, working alongside teammates on the iPad game screen and console input.',
    stack: ['SwiftUI', 'Embedded Swift (ESP32-C6) with Wi-Fi', 'three.js'],
    image: { src: '/img/martonun.png', alt: 'Martonun installation', bg: '#032221' },
    links: [
      {
        label: 'Demo video',
        href: 'https://youtube.com/shorts/emDpcLTDKmE?feature=share',
      },
    ],
  },
  {
    slug: 'ios-aujour',
    name: 'iOS App — Aujour',
    summary: 'A native SwiftUI audio journaling app, currently in TestFlight beta.',
    detail:
      'Aujour lowers the friction of journaling by letting users pick a daily prompt and speak instead of type, then organizes recordings into a browsable monthly calendar of memories.',
    role: 'Solo Product Manager + iOS Developer — wrote the PRD, ran peer interviews to validate assumptions, and built the app end-to-end using SwiftUI and SwiftData in an MVVM architecture.',
    stack: ['SwiftUI', 'SwiftData', 'AVFoundation'],
    image: { src: '/img/aujour.png', alt: 'Aujour app screenshot', bg: '#ffffff' },
    links: [
      {
        label: 'Case study',
        href: 'https://app.notion.com/p/Building-aujour-prompt-based-audio-journal-3d613100347f805fa3d9cc8c189e26b9?source=copy_link',
      },
      {
        label: 'TestFlight',
        href: 'https://testflight.apple.com/join/GT1VeS1c',
      },
    ],
  },
  {
    slug: 'ios-gowes',
    name: 'iOS Prototype — Gowes',
    summary: 'A native SwiftUI app built during Apple Developer Academy.',
    detail:
      'Gowes helps cyclists estimate pollution exposure based on their route, duration, and departure time using spatio-temporal model.',
    role: 'Project Manager + iOS Developer — coordinated 4 teammates, managed the project timeline and task board, and implemented the UI and MapKit-based route logic.',
    stack: ['SwiftUI', 'MapKit', 'CoreML', 'Foundation Models'],
    image: { src: '/img/gowes.png', alt: 'Gowes app screenshot', bg: '#f2f2f2' },
    links: [
      {
        label: 'Demo video',
        href: 'https://youtube.com/shorts/jEBoGlyrjgk?feature=share',
      },
    ],
  },
  {
    slug: 'ios-datemate',
    name: 'iOS Prototype — Datemate',
    summary: 'A native SwiftUI app built during Apple Developer Academy.',
    detail: 'Datemate helps couples decide where to go for a date based on their preferences.',
    role: 'iOS Developer on a team of 5 — implemented the home screen UI and the solo recommendation flow.',
    stack: ['SwiftUI', 'Foundation Models', 'GameKit'],
    image: { src: '/img/datemate.png', alt: 'Datemate app screenshot', bg: '#f5f5f5' },
    links: [
      {
        label: 'Demo video',
        href: 'https://youtube.com/shorts/Or-MWtZM2Z0?feature=share',
      },
    ],
  },
  {
    slug: 'blog-migration',
    name: 'HSB Blog Migration',
    summary: 'Migrated the company blog to a new template, solo.',
    detail:
      'Migrated the company blog to a new template as the sole developer, rebuilding it for performance — improving PageSpeed scores to 91 on mobile and 99 on desktop.',
    stack: ['WordPress'],
    metric: { label: 'PageSpeed (mobile)', value: '91', kind: 'add' },
    links: [
      {
        label: 'Live site',
        href: 'https://blog.hsb.co.id',
      },
    ],
  },
];

export type LogEntry = {
  range: string;
  role: string;
  org: string;
  location: string;
  diff: { kind: 'add' | 'del'; text: string }[];
};

export const log: LogEntry[] = [
  {
    range: '2026 — present',
    role: 'iOS Development',
    org: 'Apple Developer Academy',
    location: 'Tangerang, ID',
    diff: [
      { kind: 'add', text: 'SwiftUI + UIKit across 7 prototypes' },
      { kind: 'add', text: 'UX research: interviews, usability testing' },
    ],
  },
  {
    range: '2024 — 2025',
    role: 'Web Developer',
    org: 'HSB Investasi',
    location: 'Jakarta, ID',
    diff: [
      { kind: 'add', text: 'Sole dev: site, blog, landing pages, internal dashboards' },
      { kind: 'add', text: 'Blog migration — 91 mobile / 99 desktop' },
    ],
  },
  {
    range: '2022 — 2023',
    role: 'Frontend Engineer',
    org: 'Great Connection System',
    location: 'Singapore (remote)',
    diff: [
      { kind: 'add', text: 'Dashboards: energy usage, bookings' },
      { kind: 'add', text: 'Next.js, Tailwind, Ant Design, FusionCharts' },
    ],
  },
  {
    range: '2021 — 2022',
    role: 'Full Stack Engineer',
    org: 'FinAccel (Kredivo)',
    location: 'Jakarta, ID',
    diff: [
      { kind: 'add', text: 'Internal tools for lending + merchant onboarding' },
      { kind: 'add', text: 'React, Next.js, GraphQL, Docker' },
    ],
  },
  {
    range: '2020 — 2021',
    role: 'Full Stack JavaScript Instructor',
    org: 'Hacktiv8',
    location: 'Jakarta, ID',
    diff: [
      { kind: 'add', text: 'Taught JS fundamentals + REST APIs' },
      { kind: 'add', text: 'Reviewed daily challenges & live code' },
    ],
  },
];

export const social = [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/risantomulyo' }];
