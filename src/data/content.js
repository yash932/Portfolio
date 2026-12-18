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

// Each project is a dossier entry: closed it shows only `title`, `tags` and
// index; opened it shows `description`, `points`, `meta` and a call to action.
//
// `image` is deliberately absent for now — until Yash sends screenshots and
// gameplay captures, the component renders a labelled placeholder frame using
// `shotTag`. Adding `image: '/work/<file>'` to an entry swaps the real picture
// in with no component change.
export const projects = [
  {
    title: 'Elevator Simulation',
    kind: 'Game',
    tags: ['Unity', 'C#', 'WebGL'],
    description:
      'A physics-based elevator simulation built in Unity and shipped to the web as a playable WebGL build.',
    points: [
      'Physics-driven car movement and door sequencing',
      'Shipped as a browser-playable WebGL build',
      'Published on itch.io under sand-box-games',
    ],
    meta: [
      { label: 'Engine', value: 'Unity' },
      { label: 'Language', value: 'C#' },
      { label: 'Status', value: 'Live' },
    ],
    shotTag: 'Gameplay capture',
    link: 'https://sand-box-games.itch.io/elevator',
    cta: 'Play in browser',
    status: 'Live',
    featured: true,
  },
  {
    title: 'Drone Simulator',
    kind: 'Game',
    tags: ['Unity', 'C#', '3 platforms'],
    description:
      'A drone flight simulator built in Unity, released across HTML5, Windows and Android — pilot a drone through a simulated environment.',
    points: [
      'Flight model with responsive multi-axis control',
      'Released on three platforms from one build pipeline',
      'Published on itch.io under sand-box-games',
    ],
    meta: [
      { label: 'Engine', value: 'Unity' },
      { label: 'Platforms', value: 'HTML5 · Windows · Android' },
      { label: 'Status', value: 'Live' },
    ],
    shotTag: 'Flight footage',
    link: 'https://sand-box-games.itch.io/drone-simulator',
    cta: 'Play in browser',
    status: 'Live',
    featured: true,
  },
  {
    title: 'Doctor Management System',
    kind: 'Web',
    tags: ['React', 'Node.js', 'REST'],
    description:
      'A full-stack healthcare platform with real-time doctor–patient chat, appointment scheduling and automated EHR generation.',
    points: [
      'Real-time chat between doctor and patient',
      'Appointment scheduling tied to patient records',
      'Automated electronic health record generation',
    ],
    meta: [
      { label: 'Front end', value: 'React' },
      { label: 'Back end', value: 'Node.js' },
      { label: 'Interface', value: 'REST API' },
    ],
    shotTag: 'Interface screenshot',
    link: 'https://github.com/yash932',
    cta: 'View source',
  },
  {
    title: 'AR Car Detection',
    kind: 'AR',
    tags: ['Unity', 'AR Foundation', 'ML'],
    description:
      'An augmented reality app built with AR Foundation and machine learning for real-time car detection in the camera feed.',
    points: [
      'Real-time detection overlaid on the live camera feed',
      'Machine-learning model wired into AR Foundation',
    ],
    meta: [
      { label: 'Engine', value: 'Unity' },
      { label: 'Framework', value: 'AR Foundation' },
      { label: 'Model', value: 'AI / ML' },
    ],
    shotTag: 'AR capture',
    link: 'mailto:yashpathak810@gmail.com?subject=AR%20Car%20Detection%20demo',
    cta: 'Request a demo',
  },
  {
    title: 'Card Battler',
    kind: 'Game',
    tags: ['Unity', 'C#', 'Game AI'],
    description:
      'A strategy card game featuring AI-driven enemy behaviour, a mana resource system and turn-based battle mechanics.',
    points: [
      'AI opponent that reacts to board state',
      'Mana economy balanced across turn-based rounds',
    ],
    meta: [
      { label: 'Engine', value: 'Unity' },
      { label: 'Language', value: 'C#' },
      { label: 'Systems', value: 'Game AI' },
    ],
    shotTag: 'Battle screenshot',
    link: 'mailto:yashpathak810@gmail.com?subject=Card%20Battler%20demo',
    cta: 'Request a demo',
  },
]
