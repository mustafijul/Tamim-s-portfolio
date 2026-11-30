// ✏️ Edit everything about the portfolio here — no need to touch the components.

export const profile = {
  name: 'Mustafijul Islam Tamim',
  shortName: 'Tamim',
  role: 'Web Developer · Social Media Manager · Video Editor',
  intro:
    'I build fast, clean websites with React and Node.js, grow audiences on social media, and edit videos that keep people watching. A CSE graduate who ships real work for real clients.',
  // Add your contact details — empty fields are hidden automatically.
  email: 'mustafijulislam21@gmail.com',
  phone: '',
  whatsapp: '01328342516', // shown as a WhatsApp chat link (+880)
  github: 'https://github.com/mustafijul',
  linkedin: '',
  facebook: '',
  youtube: '',
  cv: '', // link to your CV/resume PDF
}

export const stats = [
  { value: '739', label: 'YouTube subscribers grown from 18' },
  { value: '150+', label: 'class videos edited' },
  { value: '3', label: 'live websites shipped' },
]

export const projects = [
  {
    title: 'NikahLife',
    tag: 'Matrimony platform',
    url: 'https://nikahlife-three.vercel.app/',
    host: 'nikahlife-three.vercel.app',
    image: 'projects/nikahlife.jpg',
    desc: 'A halal matrimony platform where every biodata is phone-verified and all communication goes through the guardian. Bangla/English, dark mode, free biodata creation.',
    stack: ['React', 'Bilingual', 'Dark mode'],
    color: '#c2185b',
  },
  {
    title: 'FumeHaat',
    tag: 'E-commerce',
    url: 'https://fumehaat.vercel.app/',
    host: 'fumehaat.vercel.app',
    image: 'projects/fumehaat.jpg',
    desc: 'A Bangla attar and perfume store with a product hero slider, wishlist, cart, bundle offers, a scent quiz and WhatsApp ordering.',
    stack: ['Next.js', 'Cart & wishlist', 'WhatsApp orders'],
    color: '#c0601f',
  },
  {
    title: 'Odommo Academy',
    tag: 'EdTech platform',
    url: 'https://www.odommoacademy.com/',
    host: 'odommoacademy.com',
    image: 'projects/odommo.jpg',
    desc: 'An online learning platform for NCTB Class 5–12 students, with courses, free classes, a teacher panel and 1,100+ active learners.',
    stack: ['Courses', 'Teacher panel', 'Bangla UI'],
    color: '#f05a0a',
  },
]

export const experience = [
  {
    role: 'Media Manager & Developer',
    company: 'Innobiz',
    url: 'https://web.facebook.com/innobiz2026',
    duration: '5 months',
    type: 'Media · Development',
    points: [
      'Managed social media and media content for the brand',
      'Developed and maintained web projects',
      'Planned, edited and published video content',
    ],
    tags: ['Social media', 'Web development', 'Video editing'],
  },
]

export const services = [
  {
    title: 'Web Development',
    text: 'Responsive websites and web apps with React and Node.js — from landing pages to full products, deployed and live.',
    points: ['React & JavaScript', 'Node.js back ends', 'Responsive, fast, SEO-friendly'],
  },
  {
    title: 'Social Media Management',
    text: 'Content planning, posting and channel growth. I took a YouTube channel from 18 to 739 subscribers.',
    points: ['YouTube channel growth', 'Content strategy', 'Facebook Page management'],
  },
  {
    title: 'Video Editing',
    text: 'Clean, engaging edits for educational content. 150+ class videos edited and published.',
    points: ['Class & course videos', 'Cuts, captions, graphics', 'YouTube-ready exports'],
  },
]

export const skills = [
  { name: 'JavaScript', group: 'Code' },
  { name: 'React', group: 'Code' },
  { name: 'Node.js', group: 'Code' },
  { name: 'HTML & CSS', group: 'Code' },
  { name: 'Git & GitHub', group: 'Code' },
  { name: 'Vercel deployment', group: 'Code' },
  { name: 'YouTube growth', group: 'Social' },
  { name: 'Content planning', group: 'Social' },
  { name: 'Facebook Pages', group: 'Social' },
  { name: 'Video editing', group: 'Video' },
  { name: 'Educational content', group: 'Video' },
]

export const education = {
  degree: 'BSc in Computer Science & Engineering',
  school: 'Leading University',
}
