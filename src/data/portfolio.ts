/**
 * Central portfolio data — generated from Yash Ramkrushna Kawde's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile: {
  fullName: string;
  displayName: string;
  firstName: string;
  firstNameTitle: string;
  seriesTag: string;
  originalLabel: string;
  badgeLabel: string;
  role: string;
  primaryFocus: string;
  primaryFocusSub: string;
  tagline: string[];
  intro: string;
  location: string;
  phone: string;
  email: string;
  links: { linkedin?: string; github?: string };
  resumePdf?: string;
  portrait?: { src: string; srcSet: string; alt: string };
  interests: string[];
  reference: { name: string; email: string; phone: string };
} = {
  fullName: 'Yash Ramkrushna Kawde',
  displayName: 'Yash Kawde',
  firstName: 'YASH',
  firstNameTitle: 'Yash',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KAWDE ORIGINAL',
  badgeLabel: 'SEC·OPS',
  role: 'Cyber Security Student',
  primaryFocus: 'Cyber Security',
  primaryFocusSub: 'Ethical Hacking · Networking · Linux',
  tagline: ['Cyber Security', 'Ethical Hacking', 'Networking', 'Python'],
  intro:
    'Motivated Cyber Security student with knowledge of networking, ethical hacking, Linux, and security fundamentals. Passionate about penetration testing, system security, and learning modern cybersecurity tools.',
  location: 'Vaijapur, Maharashtra (423701)',
  phone: '+91 8237472613',
  email: 'kawdeyash26@gmail.com',
  links: {
    // Add your LinkedIn & GitHub URLs here when ready:
    // linkedin: 'https://www.linkedin.com/in/your-handle/',
    // github: 'https://github.com/your-username',
  },
  // Drop your PDF into public/assets/Yash_Kawde_Resume.pdf and uncomment:
  // resumePdf: '/assets/Yash_Kawde_Resume.pdf',
  // Run `npm run images` after placing pic1.jpeg & pic.png in the project root, then uncomment:
  // portrait: {
  //   src: '/assets/portrait-720.webp',
  //   srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
  //   alt: 'Portrait of Yash Ramkrushna Kawde',
  // },
  interests: ['Penetration Testing', 'System Security', 'Modern Cybersecurity Tools'],
  reference: {
    name: 'Sanjivani University',
    email: 'sanjivaniuniversity@sanjivani.edu.in',
    phone: '9137700700',
  },
};

export const education = [
  {
    school: 'Sanjivani University',
    place: 'Maharashtra',
    degree: 'B.Tech in Cyber Security (Pursuing)',
    period: '2025 – Present',
    score: 'Pursuing',
  },
  {
    school: 'Maharashtra Board',
    place: 'Maharashtra',
    degree: 'Higher Secondary (12th Science)',
    period: '2024 – 2025',
    score: '60.00%',
  },
];

export const experience = [
  {
    company: 'Freelancer',
    role: 'Cybersecurity & IT Consultant',
    place: 'Remote / Independent',
    period: '2023 – Present',
    points: [
      'Website security auditing and basic penetration testing for small businesses, websites, and apps.',
      'Vulnerability assessment and reporting, malware scanning, and system cleanup.',
      'Wi-Fi and network security setup, troubleshooting, firewall, and antivirus configuration.',
      'Secure WordPress setup and protection, social media and account security consultation, and cybersecurity awareness training for students or staff.',
    ],
  },
  {
    company: 'DJ Spectra Committee — Sanjivani University',
    role: 'Photography Head',
    place: 'Sanjivani University',
    period: 'University Events',
    points: [
      'Managed event shoots across Sanjivani University and led the photography team during campus events.',
      'Handled backend event technical operations including screen displaying and audio controlling.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'password-strength-checker',
    title: 'Password Strength Checker',
    year: 'Project',
    genre: 'Python • Security Fundamentals',
    logline: 'A Python utility that evaluates password complexity and resilience against common weaknesses.',
    stack: ['Python', 'Cybersecurity', 'Security Fundamentals'],
    build: [
      'Built in Python to evaluate password entropy, character diversity, length, and weak-pattern risks.',
      'Designed to encourage stronger credential hygiene as part of foundational security practice.',
    ],
    features: [
      'Length and character-class validation',
      'Strength scoring and feedback',
      'Built with Python',
    ],
    metrics: [],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'keylogger-detection-tool',
    title: 'Simple Keylogger Detection Tool',
    year: 'Project',
    genre: 'Endpoint Security • Defense',
    logline: 'A detection tool focused on identifying suspicious keylogging behavior on a host system.',
    stack: ['Cybersecurity', 'System Security', 'Programming'],
    build: [
      'Developed a lightweight detection tool aimed at spotting anomalous processes and potential keylogger activity.',
      'Applies system security fundamentals and malware awareness principles.',
    ],
    features: [
      'Process and activity inspection',
      'Host-level threat awareness',
      'Lightweight diagnostic workflow',
    ],
    metrics: [],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'shield',
  },
  {
    id: 'network-scanner',
    title: 'Network Scanner',
    year: 'Project',
    genre: 'Python • Networking',
    logline: 'A Python-based network scanner for discovering active hosts and inspecting local network visibility.',
    stack: ['Python', 'Networking', 'Security Tools'],
    build: [
      'Created a Python network scanning script to probe subnets, identify reachable hosts, and map network endpoints.',
      'Supports reconnaissance and basic network troubleshooting workflows.',
    ],
    features: [
      'Active host discovery',
      'Python-driven network probing',
      'Clear terminal output for diagnostics',
    ],
    metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'login-authentication-system',
    title: 'Login Authentication System',
    year: 'Project',
    genre: 'Access Control • Application Security',
    logline: 'An authentication workflow implementing user verification and secure access control fundamentals.',
    stack: ['Programming', 'Cybersecurity', 'Access Control'],
    build: [
      'Implemented a login authentication system covering credential verification and protected entry flows.',
      'Built with attention to common authentication security pitfalls.',
    ],
    features: [
      'Credential validation flow',
      'Protected login handling',
      'Access control fundamentals',
    ],
    metrics: [],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'phishing-link-detection',
    title: 'Phishing Link Detection',
    year: 'Project',
    genre: 'Threat Detection • Web Security',
    logline: 'A link analysis tool for flagging suspicious URLs and potential phishing indicators.',
    stack: ['Cybersecurity', 'Programming', 'Threat Analysis'],
    build: [
      'Built a phishing link detection utility to inspect URL structure and highlight deceptive patterns.',
      'Supports safer browsing and cybersecurity awareness for everyday users.',
    ],
    features: [
      'Suspicious URL pattern checks',
      'Phishing indicator screening',
      'Awareness-focused threat analysis',
    ],
    metrics: [],
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'port-scanner',
    title: 'Port Scanner',
    year: 'Project',
    genre: 'Networking • Recon',
    logline: 'A port scanning utility to enumerate open network ports and exposed services on a target host.',
    stack: ['Networking', 'Programming', 'Penetration Testing'],
    build: [
      'Engineered a port scanner to test TCP connectivity across port ranges and identify listening services.',
      'Applied during foundational vulnerability assessment and network auditing practice.',
    ],
    features: [
      'Target port enumeration',
      'Service exposure checks',
      'Foundational recon utility',
    ],
    metrics: [],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'packet-sniffer',
    title: 'Packet Sniffer',
    year: 'Project',
    genre: 'Networking • Traffic Analysis',
    logline: 'A packet capture and inspection utility for observing network traffic at the packet level.',
    stack: ['Networking', 'Linux', 'Traffic Analysis'],
    build: [
      'Created a packet sniffer to capture and examine network packets flowing across an interface.',
      'Strengthens understanding of protocol headers, traffic behavior, and network defense.',
    ],
    features: [
      'Packet-level traffic inspection',
      'Protocol visibility',
      'Hands-on network diagnostics',
    ],
    metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'fortinet-fcf',
    title: 'Certified Fundamentals',
    org: 'Fortinet',
    detail: 'Fortinet Certified Fundamentals in Cybersecurity — backed by Fortinet.',
    laurel: 'Fortinet Certified',
  },
  {
    id: 'tata-forage-genai',
    title: 'Gen AI Data Analytics',
    org: 'TATA & Forage',
    detail: 'Gen AI Powered Data Analytics — backed by TATA & Forage.',
    laurel: 'Industry Backed',
  },
  {
    id: 'freelance-sec',
    title: 'Freelance Security',
    org: '2023 – Present',
    detail: 'Website security auditing, basic penetration testing, Wi-Fi security, WordPress hardening, and awareness training.',
    laurel: 'Field Practice',
  },
  {
    id: 'dj-spectra',
    title: 'Photography Head',
    org: 'DJ Spectra · Sanjivani',
    detail: 'Led the university photography team and managed backend screen display and audio control for campus events.',
    laurel: 'Campus Leadership',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Fortinet', name: 'Fortinet Certified Fundamentals in Cybersecurity' },
  { issuer: 'TATA & Forage', name: 'Gen AI Powered Data Analytics' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Offensive & defensive fundamentals',
    skills: [
      { name: 'Ethical Hacking', mono: 'Eh', note: 'Core' },
      { name: 'Penetration Testing', mono: 'Pt' },
      { name: 'Vulnerability Assessment', mono: 'Va' },
      { name: 'Website Security Auditing', mono: 'Wa' },
      { name: 'Malware Scanning', mono: 'Ms' },
      { name: 'WordPress Security', mono: 'Wp' },
      { name: 'Firewall & Antivirus', mono: 'Fw' },
      { name: 'Security Awareness', mono: 'Sa' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Protocols, traffic & wireless security',
    skills: [
      { name: 'Networking', mono: 'Nw', note: 'Core' },
      { name: 'Wi-Fi Security', mono: 'Wf' },
      { name: 'Port Scanning', mono: 'Ps' },
      { name: 'Packet Sniffing', mono: 'Pk' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Scripting & security utilities',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'Programming', mono: 'Pr' },
    ],
  },
  {
    id: 'tools',
    title: 'Systems & Tools',
    subtitle: 'Operating systems, tools & event tech',
    skills: [
      { name: 'Linux', mono: 'Lx', note: 'Core' },
      { name: 'Security Tools', mono: 'St' },
      { name: 'System Cleanup', mono: 'Sc' },
      { name: 'Screen & Audio Control', mono: 'Av' },
      { name: 'Event Photography', mono: 'Ph' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears across projects, experience, or certifications on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  'Ethical Hacking': ['B.Tech Cyber Security', 'Freelance Security Practice'],
  'Penetration Testing': ['Freelance Website & App Testing', 'Port Scanner'],
  'Vulnerability Assessment': ['Freelance Auditing & Reporting'],
  'Website Security Auditing': ['Small Business Security Audits'],
  'Malware Scanning': ['System Cleanup & Keylogger Detection Tool'],
  'WordPress Security': ['Secure WordPress Setup & Protection'],
  'Firewall & Antivirus': ['Freelance Endpoint Hardening'],
  'Security Awareness': ['Training for Students & Staff', 'Phishing Link Detection'],
  Networking: ['Network Scanner', 'Packet Sniffer', 'Port Scanner'],
  'Wi-Fi Security': ['Freelance Wi-Fi & Network Setup'],
  'Port Scanning': ['Port Scanner Project'],
  'Packet Sniffing': ['Packet Sniffer Project'],
  Python: ['Password Strength Checker', 'Network Scanner'],
  Programming: ['Login Authentication System', 'Phishing Link Detection'],
  Linux: ['Security Fundamentals', 'Packet Sniffer'],
  'Security Tools': ['Fortinet Certified Fundamentals', 'Keylogger & Phishing Detection'],
  'Screen & Audio Control': ['DJ Spectra Committee, Sanjivani University'],
  'Event Photography': ['Photography Head, DJ Spectra Committee'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Early Freelance Practice',
    period: '2023 – Present',
    synopsis: 'Hands-on cybersecurity freelancing — helping businesses, students, and everyday users stay secure.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Security Auditing',
        description: 'Website security auditing, basic penetration testing, and vulnerability assessment & reporting for small businesses.',
        tags: ['Auditing', 'VAPT', 'Reporting'],
        runtime: '2023 – Present',
        palette: crimson,
      },
      {
        code: 'S01 E02',
        title: 'Hardening & Defense',
        description: 'Wi-Fi/network security setup, firewall and antivirus configuration, malware scanning, and secure WordPress protection.',
        tags: ['Network Security', 'WordPress', 'Malware Cleanup'],
        runtime: 'Freelance',
        palette: amber,
      },
      {
        code: 'S01 E03',
        title: 'Awareness & Consultation',
        description: 'Cybersecurity awareness training for students and staff alongside social media and account security consultation.',
        tags: ['Awareness Training', 'Account Security'],
        runtime: 'Freelance',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Higher Secondary',
    period: '2024 – 2025',
    synopsis: 'Higher Secondary (12th Science) under Maharashtra Board.',
    episodes: [
      {
        code: 'S02 E01',
        title: '12th Science',
        description: 'Completed Higher Secondary (12th Science) under Maharashtra Board with 60.00%.',
        tags: ['Maharashtra Board', '12th Science', '60.00%'],
        runtime: '2024 – 2025',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Enter: Cyber Security',
    period: '2025 – Present',
    synopsis: 'Pursuing B.Tech in Cyber Security at Sanjivani University while leading campus media & tech.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Undergraduate',
        description: 'Pursuing Bachelor of Technology in Cyber Security at Sanjivani University — building foundations in Linux, networking, and ethical hacking.',
        tags: ['B.Tech', 'Cyber Security', 'Sanjivani University'],
        runtime: '2025 – Present',
        palette: violet,
      },
      {
        code: 'S03 E02',
        title: 'DJ Spectra Committee',
        description: 'Photography Head at DJ Spectra Committee, Sanjivani University — leading event shoots, screen display, and audio control.',
        tags: ['Photography Head', 'Event Tech', 'Leadership'],
        runtime: 'Sanjivani University',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Security Tools & Certs',
    period: 'Projects & Credentials',
    synopsis: 'Seven hands-on security & networking builds plus Fortinet and TATA & Forage credentials.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Python & Network Recon',
        description: 'Built a Password Strength Checker, Network Scanner, Port Scanner, and Packet Sniffer to master network visibility.',
        tags: ['Python', 'Networking', 'Recon'],
        runtime: '4 Tools',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'Detection & Auth',
        description: 'Built a Simple Keylogger Detection Tool, Phishing Link Detection utility, and Login Authentication System.',
        tags: ['Detection', 'Auth', 'Defense'],
        runtime: '3 Tools',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'Certified Foundations',
        description: 'Earned Fortinet Certified Fundamentals in Cybersecurity and completed Gen AI Powered Data Analytics (TATA & Forage).',
        tags: ['Fortinet', 'TATA & Forage'],
        runtime: '2 Credentials',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Core discipline', title: 'Cyber Security', detail: 'B.Tech at Sanjivani University (2025 – Present)', palette: crimson },
  { label: 'Security certification', title: 'Fortinet FCF', detail: 'Certified Fundamentals in Cybersecurity', palette: amber },
  { label: 'Industry program', title: 'TATA & Forage', detail: 'Gen AI Powered Data Analytics', palette: ocean },
  { label: 'Field experience', title: 'Freelancer', detail: 'Auditing, VAPT & security setup since 2023', palette: jade },
  { label: 'Primary language', title: 'Python', detail: 'Password Strength Checker & Network Scanner', palette: violet },
  { label: 'Traffic analysis', title: 'Packet Sniffer', detail: 'Packet-level inspection & protocol visibility', palette: ocean },
  { label: 'Recon tool', title: 'Port Scanner', detail: 'Enumerating open ports & exposed services', palette: jade },
  { label: 'Threat defense', title: 'Phishing Detection', detail: 'Inspecting links for deceptive patterns', palette: crimson },
  { label: 'Endpoint check', title: 'Keylogger Detector', detail: 'Spotting suspicious host-level activity', palette: amber },
  { label: 'Campus leadership', title: 'DJ Spectra', detail: 'Photography Head & event backend tech', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · Cyber Security',
    lines: ['Sanjivani University', '2025 – Present (Pursuing)'],
    chips: ['Cyber Security', 'Networking', 'Linux'],
  },
  {
    kicker: 'Core Stack',
    title: 'Security First.',
    lines: ['Ethical Hacking · Penetration Testing · Networking', 'Python · Linux · Vulnerability Assessment'],
    chips: ['Ethical Hacking', 'Python', 'Linux', 'Networking', 'VAPT'],
  },
  {
    kicker: 'Experience',
    title: 'In The Field',
    lines: [
      'Freelancer · 2023 – Present',
      'Website Auditing · VAPT · Wi-Fi Security · WordPress Hardening',
      'Photography Head · DJ Spectra Committee, Sanjivani University',
    ],
  },
  {
    kicker: 'Projects',
    title: '7 Security Builds',
    lines: [
      'Password Strength Checker · Network Scanner · Port Scanner',
      'Packet Sniffer · Phishing Link Detection',
      'Simple Keylogger Detection Tool · Login Authentication System',
    ],
  },
  {
    kicker: 'Credentials',
    title: 'Verified Foundations',
    lines: ['Fortinet Certified Fundamentals in Cybersecurity', 'Gen AI Powered Data Analytics — TATA & Forage'],
  },
  {
    kicker: 'Current focus',
    title: 'Now exploring',
    lines: ['Penetration Testing · System Security · Modern Cybersecurity Tools'],
  },
];

export type ProfileId = 'yash' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'yash',
    name: 'Yash',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Security / Tech',
    blurb: 'Projects, stack & tools first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & print', palette: violet },
};
