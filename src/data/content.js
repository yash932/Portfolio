export const profile = {
  name: 'Yash Pathak',
  title: 'Full-Stack Web & Game Developer',
  location: 'Dehradun, India',
  tagline: 'Building immersive 3D worlds and scalable web apps.',
  bio: "I'm a Full-Stack Web and Game Developer with 1.5+ years of experience building and deploying a variety of web applications and 3D games. I love combining innovative design with robust back-end systems — from real-time gameplay in Unreal Engine and Unity to scalable React + Node.js applications.",
  email: 'yashpathak810@gmail.com',
  github: 'https://github.com/yash932',
  linkedin: 'https://linkedin.com/in/yash-pathak-2aa12a201',
  gamePortfolio: 'https://drive.google.com/drive/folders/1voaezoYFY7Nl8X04BXVlL2fz2ZAk4kxI?usp=sharing',
  resume: '/Yash_Pathak_Resume.pdf',
}

export const facts = [
  { label: 'Experience', value: '1.5+ Years' },
  { label: 'Education', value: 'B.Tech CS · UPES' },
  { label: 'CGPA', value: '8.5' },
  { label: 'Based in', value: 'Dehradun, India' },
]

export const experience = [
  {
    role: 'Game Developer',
    company: 'Learning Curve Technologies',
    period: '10/2025 – Present',
    points: [
      'Developed arcade-style games and interactive experiences using Unreal Engine.',
      'Built and optimized 3D environments for real-time gameplay.',
      'Implemented gameplay systems and performance improvements for smoother player interaction.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Smartdata Inc., Dehradun',
    period: '09/2024 – 09/2025',
    points: [
      'Developed scalable React + Node.js applications with REST API integration.',
      'Designed and optimized 3D assets for Unreal Engine environments, improving rendering performance.',
    ],
  },
  {
    role: 'Game Developer Intern',
    company: 'IBM, Patna',
    period: '06/2023 – 08/2023',
    points: [
      'Implemented procedural environment generation in Unreal Engine using code.',
      'Developed algorithms for dynamic terrain and environment simulation.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Tata Steel',
    period: '05/2023 – 06/2023',
    points: ['Built a house price prediction website using data-driven models (location, size, amenities).'],
  },
]

// Split by depth rather than one flat list, so a reader can tell what Yash
// works in daily from what he has used on specific projects.
export const skillGroups = [
  {
    category: 'Game Development',
    core: ['Unity 3D & 2D', 'Unreal Engine', 'C#'],
    working: ['C++', 'Blender', 'Substance Painter', 'Photon'],
  },
  {
    category: 'Web Development',
    core: ['JavaScript', 'React', 'Node.js', 'REST APIs'],
    working: ['Next.js', 'Express', 'MongoDB', 'SQL', 'PostgreSQL', 'Firebase'],
  },
  {
    category: 'Tools & Other',
    core: ['Git', 'GitHub'],
    working: ['Python', 'AI / ML', 'Figma'],
  },
]

// `featured` projects are the published, playable ones and lead the section.
// `accent` gives each card its own colour so the grid doesn't read as one block.
export const projects = [
  {
    title: 'Elevator Simulation',
    description:
      'A physics-based elevator simulation built in Unity and shipped to the web as a playable WebGL build.',
    tags: ['Unity', 'C#', 'WebGL'],
    link: 'https://sand-box-games.itch.io/elevator',
    linkLabel: 'Play on itch.io',
    kind: 'Game',
    accent: '#7dd3fc',
    status: 'Live',
    featured: true,
  },
  {
    title: 'Drone Simulator',
    description:
      'A drone flight simulator built in Unity, released across HTML5, Windows, and Android — pilot a drone through a simulated environment.',
    tags: ['Unity', 'C#', 'Multi-platform'],
    link: 'https://sand-box-games.itch.io/drone-simulator',
    linkLabel: 'Play on itch.io',
    kind: 'Game',
    accent: '#a78bfa',
    status: 'Live',
    featured: true,
  },
  {
    title: 'Doctor Management System',
    description:
      'A full-stack healthcare platform with real-time doctor-patient chat, appointment scheduling, and automated EHR generation.',
    tags: ['React', 'Node.js', 'REST API'],
    link: 'https://github.com/yash932',
    kind: 'Web',
    accent: '#34d399',
  },
  {
    title: 'AR Car Detection App',
    description:
      'An augmented reality app built with AR Foundation and machine learning for real-time car detection in the camera feed.',
    tags: ['Unity', 'AR Foundation', 'AI / ML'],
    link: 'https://drive.google.com/drive/folders/1voaezoYFY7Nl8X04BXVlL2fz2ZAk4kxI?usp=sharing',
    kind: 'Game',
    accent: '#f472b6',
  },
  {
    title: 'Card Battler Game',
    description:
      'A strategy card game featuring AI-driven enemy behavior, a mana resource system, and turn-based battle mechanics.',
    tags: ['Unity', 'C#', 'Game AI'],
    link: 'https://drive.google.com/drive/folders/1voaezoYFY7Nl8X04BXVlL2fz2ZAk4kxI?usp=sharing',
    kind: 'Game',
    accent: '#fbbf24',
  },
]
