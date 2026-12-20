// ─────────────────────────────────────────────────────────────
// Everything personal about the site lives in this one file.
// Edit the text here; the pages pick it up automatically.
// Lines marked TODO are optional extras you can fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aditya Kukreja',
  headline: 'I work in quant research in London, and spend my free time travelling and sailing.',
  location: 'London, UK',
  intro: [
    "Hi, I'm Aditya. I work on trading research at Squarepoint in London. I studied Electrical Engineering at IIT Madras, where I spent a lot of my time tinkering with robots.",
    "This is a small corner of the internet for the things I build, the things I write, and photos from places I've been lucky enough to visit.",
  ],
  photo: '/photos/me.jpg',
  email: 'aditya.kukreja@outlook.com', // leave empty to hide it
  links: {
    github: 'https://github.com/aditya-kukreja',
    linkedin: 'https://www.linkedin.com/in/adityakukreja',
  },
};

// Shown on the home page as a quick snapshot. Edit freely.
export const quickFacts = [
  { label: 'Currently', value: 'Working in London' },
  { label: 'Based in', value: 'London, by way of India' },
  { label: 'Currently into', value: 'Sailing and stargazing' },
  { label: 'Speaks', value: 'Sindhi, Hindi, English' },
];

export const experience = [
  {
    role: 'Quantitative Analyst',
    org: 'Squarepoint',
    period: 'Jun 2024 – Present',
    place: 'London',
    points: ['Research on trading signals across futures, FX, ETFs and rates.'],
  },
  {
    role: 'Quantitative Trading Intern',
    org: 'Optiver',
    period: 'May – Jul 2023',
    place: 'Amsterdam',
    points: [
      'Learned options trading through a training programme and simulated trading.',
      'Worked on models that help decide when the trading system should react to a trade.',
    ],
  },
  {
    role: 'Autonomous Lead',
    org: 'Team Anveshak, IIT Madras',
    period: 'Jul 2021 – May 2023',
    place: 'Chennai',
    points: [
      "Worked on the autonomous driving software for the college's Mars rover team, and travelled with the team to a rover competition in Istanbul.",
      'Messed around with ROS, LiDARs, depth cameras, IMUs and Arduinos.',
    ],
  },
  {
    role: 'Student clubs',
    org: 'IIT Madras',
    period: '2021 – 2022',
    place: 'Chennai',
    points: [
      'Helped run the programming club, workshops for the Shaastra tech fest, and a short stint at E-Cell.',
    ],
  },
];

export const education = [
  { degree: 'B.Tech, Electrical Engineering', school: 'IIT Madras', period: '2020 – 2024', note: '' },
];

export const awards = ['KVPY Scholarship (2019)', 'National Standard Examination in Astronomy (NSEA)'];

export const skills = [
  'Options & derivatives', 'Alpha research', 'Signal construction', 'Stochastic calculus',
  'Portfolio optimization', 'Machine learning', 'Python', 'C++', 'ROS',
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  repo: string;
  demo?: string;
  featured?: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    name: 'Quantlab',
    blurb:
      'A research and backtesting toolkit for mid-frequency trading strategies. Data download and validation, signal research, a daily backtester with realistic costs, walk-forward testing and overfitting statistics.',
    tags: ['Python', 'Quant', 'Backtesting'],
    repo: 'https://github.com/aditya-kukreja/Quantlab',
    demo: '/play/quantlab/',
    featured: true,
    year: '2026',
  },
  {
    name: 'Othello AI',
    blurb:
      'A playable Othello game in the browser with a minimax opponent. Corners and safe edges are weighted to make the AI play like a strong human.',
    tags: ['JavaScript', 'Game AI', 'Minimax'],
    repo: 'https://github.com/aditya-kukreja/Othello',
    demo: '/projects/#play',
    featured: true,
    year: '2022',
  },
  {
    name: 'SAT Solver',
    blurb:
      'A DPLL solver for the NP-complete SAT problem with backtracking and pruning, used to solve Sudoku puzzles encoded as CNF.',
    tags: ['Python', 'Algorithms', 'Logic'],
    repo: 'https://github.com/aditya-kukreja/SAT-Solver',
    demo: '/play/sudoku/',
    featured: true,
    year: '2022',
  },
  {
    name: 'Turtlesim Navigation',
    blurb:
      'The ROS Navigation Stack driving a turtlesim robot autonomously to a set of goals using simulated laser scans.',
    tags: ['ROS', 'Robotics', 'C++'],
    repo: 'https://github.com/aditya-kukreja/Turtlesim-Navigation',
    year: '2021',
  },
  {
    name: 'Autonomous Navigation',
    blurb: 'Autonomous navigation for a mobile robot in ROS, built around the ROS Navigation Stack.',
    tags: ['ROS', 'Robotics'],
    repo: 'https://github.com/aditya-kukreja/autonomous',
    year: '2022',
  },
  {
    name: 'Facial Recognition with Eigenfaces',
    blurb: 'Recognises faces by breaking them down into "eigenfaces" with PCA, then matching new photos against the closest known face. Written in MATLAB.',
    tags: ['MATLAB', 'Computer vision', 'PCA'],
    repo: 'https://github.com/aditya-kukreja/Facial-Recognition-using-Eigenfaces',
    featured: true,
    year: '2022',
  },
];

export const hobbies: { name: string; text: string; photo?: string }[] = [
  { name: 'Sailing', text: 'Happiest with a tiller in one hand and no signal on my phone.', photo: '/photos/sailing.jpg' },
  { name: 'Astronomy', text: 'Looking up whenever the London sky is clear, which is not often.' },
  { name: 'Etymology', text: 'I enjoy finding out where everyday words come from.' },
  { name: 'Football', text: 'FC Barcelona supporter, through the highs and the lows. Visca el Barça!' },
  { name: 'FIFA', text: 'Huge fan of the FIFA games. FIFA 14 is still the best one ever made, and I will die on that hill.' },
  { name: 'Sushi', text: 'Always on the lookout for a good spot.' },
  { name: 'R&B', text: 'The soundtrack to most of my code and all of my train rides.' },
];

// Countries visited. `iso` is the ISO 3166-1 numeric code used to colour the map.
// England, Scotland and Wales share the UK shape (826) on the map.
export const visited = [
  { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', iso: '826' },
  { name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', iso: '826' },
  { name: 'Wales', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', iso: '826' },
  { name: 'Ireland', flag: '🇮🇪', iso: '372' },
  { name: 'Netherlands', flag: '🇳🇱', iso: '528' },
  { name: 'Belgium', flag: '🇧🇪', iso: '056' },
  { name: 'France', flag: '🇫🇷', iso: '250' },
  { name: 'Germany', flag: '🇩🇪', iso: '276' },
  { name: 'Denmark', flag: '🇩🇰', iso: '208' },
  { name: 'Norway', flag: '🇳🇴', iso: '578' },
  { name: 'Czech Republic', flag: '🇨🇿', iso: '203' },
  { name: 'Austria', flag: '🇦🇹', iso: '040' },
  { name: 'Switzerland', flag: '🇨🇭', iso: '756' },
  { name: 'Italy', flag: '🇮🇹', iso: '380' },
  { name: 'Vatican City', flag: '🇻🇦', iso: '336', tiny: true },
  { name: 'Turkey', flag: '🇹🇷', iso: '792' },
  { name: 'UAE', flag: '🇦🇪', iso: '784' },
  { name: 'Thailand', flag: '🇹🇭', iso: '764' },
  { name: 'Singapore', flag: '🇸🇬', iso: '702', tiny: true },
  { name: 'Macau', flag: '🇲🇴', iso: '446', tiny: true },
  { name: 'Taiwan', flag: '🇹🇼', iso: '158' },
];

// Where you live or grew up; drawn in a different colour.
export const homeCountries = [
  { name: 'India', iso: '356' },
];

// Photo stories, one per country. Keys are country names from `visited`.
// Put images in public/photos/<country-slug>/ and list them here.
export type Story = { when?: string; story?: string; photos: { src: string; alt: string }[] };

export const stories: Record<string, Story> = {
  Turkey: {
    when: 'July 2022',
    story: 'My first trip abroad with the college rover team, for the Anatolian Rover Challenge in Istanbul. Lots of late nights fixing the rover, and a little time to see the city.',
    photos: [],
  },
  Netherlands: {
    when: 'Summer 2023',
    story: 'A summer internship in Amsterdam, with weekends spent cycling and wandering along the canals.',
    photos: [],
  },
  Norway: {
    photos: [
      { src: '/photos/norway/northern-lights.jpg', alt: 'Under the northern lights' },
      { src: '/photos/norway/tromso.jpg', alt: 'Looking out over Tromsø' },
    ],
  },
  Taiwan: {
    photos: [{ src: '/photos/taiwan/temple.jpg', alt: 'At a temple in Taiwan' }],
  },
  Macau: {
    photos: [{ src: '/photos/macau/night.jpg', alt: 'Macau at night' }],
  },
};

export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// A short "now" list: what you're focused on these days. Update every few months.
export const now = {
  updated: 'December 2026',
  items: [
    'Settling into life and work in London.',
    'Building Phase 2 of Quantlab, my side project: live order placement through Trading 212.',
    'Writing the first posts for this blog.',
    'Deciding where to go next.',
  ],
  reading: [] as string[], // TODO: e.g. 'Thinking, Fast and Slow by Daniel Kahneman'
};
