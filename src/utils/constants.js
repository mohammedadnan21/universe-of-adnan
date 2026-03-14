export const COLORS = {
  spaceBg: '#050816',
  primaryGlow: '#6C63FF',
  accent: '#00F5FF',
  secondaryGlow: '#9D4EDD',
  star: '#ffffff',
};

export const PLANETS = [
  {
    id: 'about',
    name: 'About Me',
    color: '#6C63FF',
    emissive: '#4a3fc7',
    orbitRadius: 8,
    size: 0.7,
    speed: 0.15,
    offset: 0,
    ringColor: '#6C63FF',
  },
  {
    id: 'projects',
    name: 'Projects',
    color: '#00F5FF',
    emissive: '#00a5ad',
    orbitRadius: 11,
    size: 0.85,
    speed: 0.12,
    offset: Math.PI * 0.5,
    ringColor: '#00F5FF',
  },
  {
    id: 'skills',
    name: 'Skills',
    color: '#9D4EDD',
    emissive: '#6b2fa8',
    orbitRadius: 14,
    size: 0.65,
    speed: 0.1,
    offset: Math.PI,
    ringColor: '#9D4EDD',
  },
  {
    id: 'internship',
    name: 'Internship',
    color: '#FF6B6B',
    emissive: '#c74444',
    orbitRadius: 17,
    size: 0.75,
    speed: 0.08,
    offset: Math.PI * 1.3,
    ringColor: '#FF6B6B',
  },
  {
    id: 'creator',
    name: 'Content Creator',
    color: '#FFD93D',
    emissive: '#b89a1a',
    orbitRadius: 20,
    size: 0.6,
    speed: 0.065,
    offset: Math.PI * 0.7,
    ringColor: '#FFD93D',
  },
  {
    id: 'contact',
    name: 'Contact',
    color: '#6BCB77',
    emissive: '#3d8a49',
    orbitRadius: 23,
    size: 0.55,
    speed: 0.055,
    offset: Math.PI * 1.8,
    ringColor: '#6BCB77',
  },
  {
    id: 'friends',
    name: 'Friends Galaxy',
    color: '#FF9A8B',
    emissive: '#c76b5e',
    orbitRadius: 26,
    size: 0.5,
    speed: 0.045,
    offset: Math.PI * 0.3,
    ringColor: '#FF9A8B',
  },
  {
    id: 'memories',
    name: 'Memories',
    color: '#A8E6CF',
    emissive: '#6ba88a',
    orbitRadius: 29,
    size: 0.7,
    speed: 0.038,
    offset: Math.PI * 1.5,
    ringColor: '#A8E6CF',
  },
];

export const PROFILE = {
  name: 'Mohammed Adnan',
  title: 'Computer Science Engineer',
  university: 'RV College of Engineering',
  role: 'DevOps Engineer Intern',
  company: 'Red Hat',
};

export const ABOUT_DATA = {
  story: `My name is Mohammed Adnan, and my journey is defined by adaptability, hard work, and an unwavering commitment to learning. Born and raised in Hassan, my earliest dream was to serve my community as a DC or an IAS officer. While life steered me down a different path, that initial drive for excellence never faded—it simply found a new direction in technology.

From the very beginning, I have been a highly consistent learner. I scored 91.52% in my SSLC, which laid a strong foundation for my Diploma in Electrical and Electronics Engineering, where I graduated with a 9.8 CGPA. I appeared for the DCET, secured the 48th rank across Karnataka, and stood as the 2nd ranker in Hassan.

This led me to RV College of Engineering where I transitioned into Computer Science Engineering. I have maintained a CGPA above 9 while balancing academics and memorable college experiences.

Today, I am bridging academia and industry as a DevOps intern at Red Hat working on OpenShift and Kata Containers. None of this would be possible without my parents. My ultimate dream is to build something of my own and become a successful entrepreneur.`,
  birthday: 'October 21, 2004',
  family: {
    father: 'Abdul Rasheed',
    mother: 'Arshiya Tarannum',
    sister: 'Aani Fathima',
  },
};

export const PROJECTS_DATA = [
  {
    title: 'LLVM Optimization Pass Visualizer',
    year: '2025',
    description: 'Interactive LLVM IR analysis tool built with Python, Streamlit, and Cohere API. Provides dashboards to compare passes and visualize metrics. Includes exportable reports.',
    tech: ['Python', 'Streamlit', 'Cohere API', 'LLVM'],
    color: '#00F5FF',
  },
  {
    title: 'Crypto Wallet Simulator',
    year: '2024',
    description: 'Full-stack wallet simulation using React, Tailwind, Node.js, Express, MongoDB Atlas. Uses BIP39, AES-256, PBKDF2, and SHA-256. Integrates CoinGecko API.',
    tech: ['React', 'Node.js', 'MongoDB', 'Cryptography'],
    color: '#6C63FF',
  },
  {
    title: 'Food Hygiene Inspection Platform',
    year: '2025',
    description: 'Role-based web platform with real-time checklists, geolocation, and image evidence. Includes cloud storage and automatic PDF reports.',
    tech: ['Web Platform', 'Geolocation', 'Cloud Storage', 'PDF Generation'],
    color: '#9D4EDD',
  },
];

export const SKILLS_DATA = {
  technical: {
    title: 'Technical Skills',
    items: ['C', 'C++', 'Python', 'Rust', 'Go', 'AI/ML', 'React', 'DSA', 'Linux', 'Docker', 'Git', 'VS Code'],
    color: '#00F5FF',
  },
  creative: {
    title: 'Creative Skills',
    items: ['YouTube Creator (@addyxx)', 'Video Production', 'Professional Thumbnail Design'],
    color: '#9D4EDD',
  },
  athletics: {
    title: 'Athletics',
    items: ['Physical Conditioning', 'Competitive Sports', 'Discipline & Endurance'],
    color: '#FF6B6B',
  },
};

export const CONTACT_DATA = {
  phone: '9844942547',
  email: 'muhammedadnan50007@gmail.com',
  links: [
    { name: 'LinkedIn', url: 'https://linkedin.com/in/mohammed-adnan21', icon: 'linkedin' },
    { name: 'GitHub', url: 'https://github.com/Mohammed-Adnan', icon: 'github' },
    { name: 'Instagram', url: 'https://instagram.com/__.addyxx_', icon: 'instagram' },
    { name: 'YouTube', url: 'https://youtube.com/@mohammed_adnan777', icon: 'youtube' },
    { name: 'LeetCode', url: 'https://leetcode.com/MDAdnan', icon: 'leetcode' },
  ],
};

export const FRIENDS_DATA = [
  'Meezan', 'Sankalp', 'Kanishka', 'Hrushikesh', 'Umme', 'Rutuja',
  'Nabeel', 'Manoj', 'Farhan', 'Zubair', 'Pigush Malik', 'Jeevan',
  'Anisha', 'Santrupt', 'Mehraj',
];

export const MEMORIES_DATA = {
  family: {
    title: 'Family',
    emoji: '👨‍👩‍👧',
    images: [
      { src: '/images/family/father.jpg', caption: 'Father - Abdul Rasheed' },
      { src: '/images/family/mother.jpg', caption: 'Mother - Arshiya Tarannum' },
      { src: '/images/family/sister.jpg', caption: 'Sister - Aani Fathima' },
    ],
  },
  education: {
    title: 'Education Journey',
    emoji: '🎓',
    caption: 'Journey to becoming a computer science engineer.',
    images: [
      { src: '/images/education/hassan.jpg', caption: 'Hassan' },
      { src: '/images/education/diploma.jpg', caption: 'Diploma' },
      { src: '/images/education/rvce.jpg', caption: 'RVCE' },
    ],
  },
  internship: {
    title: 'Internship Memories',
    emoji: '💼',
    caption: 'Learning DevOps and cloud technologies.',
    images: [
      { src: '/images/internship/redhat1.jpg', caption: 'Red Hat Office' },
      { src: '/images/internship/redhat2.jpg', caption: 'Work Desk' },
    ],
  },
  friends: {
    title: 'Friends',
    emoji: '🤝',
    images: [
      { src: '/images/friends/group.jpg', caption: 'The Squad' },
      { src: '/images/friends/group2.jpg', caption: 'Good Times' },
      { src: '/images/friends/group3.jpg', caption: 'Memories Together' },
    ],
  },
  creator: {
    title: 'Creator Life',
    emoji: '🎥',
    caption: 'Sharing ideas and experiences with the world.',
    images: [
      { src: '/images/creator/youtube.jpg', caption: 'YouTube Setup' },
      { src: '/images/creator/studio.jpg', caption: 'Studio' },
    ],
  },
  fitness: {
    title: 'Fitness',
    emoji: '💪',
    caption: 'Discipline, grind, and gains.',
    images: [
      { src: '/images/fitness/gym1.jpg', caption: 'Gym Session' },
      { src: '/images/fitness/gym2.jpg', caption: 'Pushing Limits' },
      { src: '/images/fitness/gym3.jpg', caption: 'Consistency Pays' },
    ],
  },
};
