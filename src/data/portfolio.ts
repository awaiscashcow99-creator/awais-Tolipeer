// ─────────────────────────────────────────────────────────────
// Portfolio content for M Awais Rasheed.
// Sources: CV (Nov 2026), Canva portfolio and the Drive portfolio folder.
// Edit anything here — every screen reads from this file.
// ─────────────────────────────────────────────────────────────
import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const DRIVE_PORTFOLIO = 'https://drive.google.com/drive/folders/1Y8qie-PdyxNWzRgVebB57gcl1TWM8oxb';
export const driveVideo = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const profile = {
  name: 'Awais Rasheed',
  fullName: 'Muhammad Awais Rasheed',
  firstName: 'Awais',
  title: 'Video Editor · Videographer · Content Creator',
  location: 'Rawalpindi, Punjab, Pakistan',
  tagline: 'Cinematic Video Editing, Visual Storytelling, Creative DOP, Graphic Designing',
  about: [
    'I’m a multidisciplinary visual creator passionate about cinematic storytelling and high-impact content creation. I craft engaging visual experiences through video editing, cinematic filmmaking, photography, drone operation, colour grading and VFX, transforming raw ideas into visually compelling stories that connect with audiences.',
    'With 6+ years of experience in cinematic editing, videography, motion graphics and commercial content production, I create engaging digital content for healthcare, hospitality, marketing agencies and social media platforms.',
    'When not editing, I explore cinematic visuals, photography and drone filmmaking to discover fresh inspiration for future creative projects.',
  ],
  focus: 'Editing, Shooting, Grading & Designing',
  industries: [
    { emoji: '🏠', label: 'Real Estate' },
    { emoji: '🍔', label: 'Food' },
    { emoji: '🩺', label: 'Healthcare' },
    { emoji: '🎉', label: 'Events & Brands' },
    { emoji: '🤖', label: 'AI Ads' },
    { emoji: '😂', label: 'Comic Videos' },
  ],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Urdu', level: 'Native' },
  ],
};

export const stats = [
  { value: '6+', label: 'Years' },
  { value: '75+', label: 'Videos' },
  { value: '15+', label: 'Brands' },
];

export type Category = {
  id: string;
  title: string;
  blurb: string;
  icon: IconName;
  gradient: readonly [string, string];
  folder: string;
};

export const categories: Category[] = [
  { id: 'reels', title: 'Shorts & Reels', blurb: 'Vertical content built for Instagram, TikTok and YouTube Shorts.', icon: 'phone-portrait', gradient: ['#C4502E', '#E2A84A'], folder: 'https://drive.google.com/drive/folders/1yAkqyJM4olghmChvEwDRFbWuMSu-KStJ' },
  { id: 'ads', title: 'Ads, UGC & Long-Form', blurb: 'DVCs, UGC scripts, explainers and event films.', icon: 'megaphone', gradient: ['#3A3532', '#6B5E52'], folder: 'https://drive.google.com/drive/folders/18T-XoovumWyLPijcimF9gGJxChyoklOh' },
  { id: 'commercials', title: 'Commercials & Teasers', blurb: 'Food, product and real-estate launch spots.', icon: 'film', gradient: ['#E2A84A', '#C98A2E'], folder: DRIVE_PORTFOLIO },
  { id: 'motion3d', title: '3D Titles & Map Animation', blurb: '3D titles, effects and animated site maps.', icon: 'cube', gradient: ['#7A8B3C', '#A3A85A'], folder: 'https://drive.google.com/drive/folders/1vY7Px7pJCNiXpU3hOFHyKQblT0xagy-Q' },
  { id: 'talking', title: 'Talking Head & Motion Graphics', blurb: 'Personal-brand edits with animated captions and graphics.', icon: 'mic', gradient: ['#8C3B2A', '#C4502E'], folder: 'https://drive.google.com/drive/folders/1ZxRTQg_F4wprXwecxFLt2RaiPVMwJ0lt' },
  { id: 'health', title: 'Healthcare', blurb: 'Clinic promos, treatments, doctor profiles and testimonials.', icon: 'medkit', gradient: ['#5B6E78', '#8EA3AD'], folder: 'https://drive.google.com/drive/folders/1CjTX1m2rGYcKT1eY0242olMshelyoPXA' },
];

export type Video = { id: string; category: string; title: string; client: string };

export const videos: Video[] = [
  { id: '1w8ZsEemKzC3vtf7LD53BukSowMN1Y3RU', category: 'reels', title: "AR Clinic — Looping Promo", client: "AR Clinics" },
  { id: '1JW96P87x4kgYBIKDKbMuiHv310L7B495', category: 'reels', title: "Oxvue — B-Roll Edit", client: "Oxvue" },
  { id: '1gi2FnDyrlpbkhP2WwrPdqNU6xUaNn-GA', category: 'reels', title: "Golden Woods — Albab Views Top Search", client: "Golden Woods" },
  { id: '1AZoe6Ab8QTax2D5_uCEVhFoNN7OapXL9', category: 'reels', title: "Menu Scrolling — Masking Reel", client: "Restaurant" },
  { id: '1VkYA5zt7DL_8JN-fl6m6Nd_KFxLW598S', category: 'reels', title: "SHGF — Colour-Graded B-Roll", client: "SHGF" },
  { id: '1MaZu0EQMzwU-ZgmU4cwLHTbq4H9EgRvJ', category: 'reels', title: "Ms Gulnaz Shah — Tribute", client: "Tribute" },
  { id: '130ZQQBH5NnYJSr6dd5Qg7fC8Y8RbxEtV', category: 'reels', title: "Regal Baby Diapers — Key Factors", client: "Regal" },
  { id: '1-8LgpLVPs0JBfdyA52OnQyLTMOJf6g8P', category: 'reels', title: "Regal — AI Music Video", client: "Regal" },
  { id: '13zwvp83kcVSJi1nDGigvDFZsjs3bzaBf', category: 'reels', title: "Casa Vista Golden Woods — Before / After", client: "Golden Woods" },
  { id: '1dCpxaAL4jIHv3ke_KzY2yNNatxwCkq4c', category: 'reels', title: "Buy Now — Promo Reel", client: "Promo" },
  { id: '18aJ4L1xaoiCfGddXbxq92xgewCA3f3Z2', category: 'reels', title: "Golden Woods Views — 2-Bed Duplex", client: "Golden Woods" },
  { id: '1-74M1mETNlEOr4OIM75RBVZMjA6GPxhb', category: 'reels', title: "Social Media Abuse — Awareness", client: "Awareness" },
  { id: '1g6KSsZpl2hV7lCrfhh8yciC3OS1VAs0M', category: 'reels', title: "Regal Baby Diapers — All Sizes", client: "Regal" },
  { id: '1lsAnHd2E4GR3QcXVPvlNlSRCljic5kbU', category: 'reels', title: "Choose Your Coffee — Product Reel", client: "Café" },
  { id: '1B0Vtf2mIFLXyPiyTIb4pWX2Y804-JsY1', category: 'reels', title: "Lake Vista — Facilities", client: "Lake Vista" },
  { id: '1q2Uf3aTDPgbGZlgbVpXKgqpbmLGo0H9-', category: 'reels', title: "Golden Woods Views — VII", client: "Golden Woods" },
  { id: '19GmdWS0GaF9IzWlzmAaXsSm1TPMYTRZb', category: 'reels', title: "AeroPress Coffee", client: "Café" },
  { id: '1_KMaJgBiv2UJRn7HNg2mdfiNB5jJKuet', category: 'reels', title: "Mada — Reel One", client: "Mada" },
  { id: '1sIl7uV4WSF864fC7Y1rabBv4dJsUUIaT', category: 'reels', title: "Brand Reel — Final Cut", client: "Brand" },
  { id: '1F8A49QsYGbYnFBJcXz-BfxSngN1vlKxb', category: 'reels', title: "Albab Views — Amenities", client: "Golden Woods" },
  { id: '1xfnnVkRGfiWffDaPIZtfuQU8uyAsdNuL', category: 'reels', title: "Funfair 2025 — Event Reel", client: "AMC" },
  { id: '1UDdv9GURcQIW4grAlxnU_u9p9HvPuFyH', category: 'reels', title: "AMC Funfair ’25", client: "AMC" },
  { id: '1sWJb8zFgN8nyHU2QwH4XIIrzxQULmDov', category: 'reels', title: "Coffee Making — Process Reel", client: "Café" },
  { id: '1D8Sh5RpaCbZGt9pXES2oy-iUDB3fTkAN', category: 'reels', title: "Items Scrolling — Product Showcase", client: "Product" },
  { id: '1w6KPqEF3ht2Dmb1JfgfuOo0P3MMRLXVw', category: 'reels', title: "Visit Northern — Animated Travel", client: "Travel" },
  { id: '1vVc9MZQewm7UeYs0F4gVJPJoaLfHB1Zx', category: 'reels', title: "Vaz — Promotional Video", client: "HelloSalam" },
  { id: '1wDIlf23MsjqCSxUrPbgY0QJTqTOpu-EX', category: 'reels', title: "2-Bed Apartments — Walkthrough", client: "Real Estate" },
  { id: '14L7OphVBDZnAts3aMYEEY1JvuVwAM-nK', category: 'reels', title: "Behind the Scenes", client: "Neemopani" },
  { id: '1D6bNY9tSs3RaAwHi-teo2geHNzv6R2La', category: 'reels', title: "Apple Juice — Product Reel", client: "Product" },
  { id: '1-KSCg_7nOqT62yQvt7RChrNtnjyhse2O', category: 'reels', title: "An Era of AI", client: "Explainer" },
  { id: '1PznR316-hGQQ3yDTPioNsK3IFvW4HmyZ', category: 'ads', title: "Regal — DVC Ad", client: "Regal" },
  { id: '19bvcJibW4UxhA_om4-HofY7Et5JmEumw', category: 'ads', title: "Agro — Rate Revised", client: "Agro" },
  { id: '1652W5GAEVxMUAkqERU-FrHhaPwWwS7W3', category: 'ads', title: "Agro — UGC Video", client: "Agro" },
  { id: '1wnswN7UotgkkGvUlFJOEPm0yA_rc-ABq', category: 'ads', title: "Z2 Eat — Opening Ad", client: "Z2 Eat" },
  { id: '1LzMpzQ43jv5IgEQ2XsfPEbpToJpWBwb_', category: 'ads', title: "Agro — Script 1", client: "Agro" },
  { id: '1ZvM-fKU7I3E5XGf5JPCfBFrm4mU6MFQV', category: 'ads', title: "Lake Vista — Voice-Over Film", client: "Lake Vista" },
  { id: '1lzCD0GyjgzwnnU1t3OeHdFATTyysIfZm', category: 'ads', title: "Regal Baby Diapers — Short Ad", client: "Regal" },
  { id: '1Wyr4QjWF5KIMmh2SDNLXkKH4ER4_yRHj', category: 'ads', title: "Solar Guard — Service Video", client: "Solar Guard" },
  { id: '1DsS9hjely3JDwCI1V2PQw-XGA0Kjti95', category: 'ads', title: "Solar Guard — Brand Film", client: "Solar Guard" },
  { id: '1SeBAJ0j0sQIGiG_Cj2XNK8zd4GcgpG0F', category: 'ads', title: "RMB — Introductory Video", client: "RMB" },
  { id: '1PwYR548l2GFYh_OzW9TunVt_I8M08wg4', category: 'ads', title: "Alminal — Complete DVC", client: "Alminal" },
  { id: '1EOCVxXOjwtq4KTyXU-wqj6hRHW5VQj5W', category: 'ads', title: "Paklite — Prize Scheme", client: "Paklite" },
  { id: '14QjLmOVtV91aeLtgq_Q_PYRny4qzlMKm', category: 'ads', title: "UGC — First Script", client: "UGC" },
  { id: '1yaEOOifD-7cU6iyjqta7pQjWUNCkw-Zi', category: 'ads', title: "Brand Film — Final", client: "Brand" },
  { id: '1eDO_jICLOaxWxUK3XPOK4IrM9M8DUPag', category: 'ads', title: "Distance & Displacement — Lecture", client: "Education" },
  { id: '1fVFxqIEPsgjJ_7eDNTnUc_LdWwOpZDn9', category: 'ads', title: "Celebrities Lost to Cancer in 2023", client: "Infotainment" },
  { id: '1LjYk8tFrYSKo5MXyqMy9z-wxTTXFoLPV', category: 'ads', title: "Shafi Medical Center", client: "Healthcare" },
  { id: '1ngjRkmhLziZ2_NtxdThBjUa8iZUlo8-Q', category: 'ads', title: "Product Review Video", client: "Review" },
  { id: '1AjOWiAVFZRNY6PGc649oUGvMe2l7DfsS', category: 'ads', title: "Agro — Script 7 (v2)", client: "Agro" },
  { id: '1w6CqPh4HQT26m5GFEHugmZo4thCZ_mO4', category: 'ads', title: "WAM Saudi Event 2025", client: "WAM" },
  { id: '1YmiBj5WwwKdYq5mR3Lq8SuUkGUzqZnWn', category: 'commercials', title: "Optica — Commercial", client: "Optica" },
  { id: '150YPKtxelmQ9Rds2or_MS-WtoaMea8mQ', category: 'commercials', title: "Monster Beef — Making Of", client: "Food" },
  { id: '1-JsSNdqHMBb4nJt0LqxKjVAd_aP_lINh', category: 'commercials', title: "Loaded Chicken Supreme", client: "Food" },
  { id: '1pM4r-e6Xy9KA7gU-69mEf_ia6eOCWs1z', category: 'commercials', title: "OPS Pro — Script 01", client: "OPS Pro" },
  { id: '1u4AVsPr6u9UA6oTfnx-a3P4jTX9H_aps', category: 'commercials', title: "Z2 — Mascot Animation", client: "Z2 Eat" },
  { id: '17N1_Ap5q2pFvzGIZYqZyT9V-9ixR6CJS', category: 'commercials', title: "Two to Tango", client: "Food" },
  { id: '1cPZzFtaDuSEuXBiQd_jLcQiHIMoU4A1j', category: 'commercials', title: "Midday Madness", client: "Food" },
  { id: '117dTuiJmBVLG5Yu8Pu2LeZRT0iYl6yis', category: 'commercials', title: "Deal 1 — Promo", client: "Food" },
  { id: '1jjLgBPrOXl1mO9Wh4iQPtzypgObpThOx', category: 'commercials', title: "Coming to Bahawalpur — Teaser", client: "Real Estate" },
  { id: '1IY_6cD8TrxLuaMGDgjvMR145y5ORdLIc', category: 'commercials', title: "Book Now — Teaser v2", client: "Real Estate" },
  { id: '1HNnWPajd5mSz9GWW1g7Vuj7pOGfDd_1G', category: 'commercials', title: "Lake Vista — New Project Teaser", client: "Lake Vista" },
  { id: '1l-aNd4faBUMNSDwFb5JJwX25ZQoH0ImY', category: 'talking', title: "Sawaira — Episode 7", client: "Talking Head" },
  { id: '1eIrwqsXA0CnrMKcQbG2SExbzpY6uzcat', category: 'talking', title: "Rida — Final Cut", client: "Talking Head" },
  { id: '1Kh2u1AqBOW9VGxPZ84xYzH_EWoVy-NSI', category: 'talking', title: "Sawaira — Episode 4", client: "Talking Head" },
  { id: '1FwaI_Anh0MOFWyrBn9-UX6ZrmZyG6h1C', category: 'talking', title: "Talking Head — Video 3", client: "Talking Head" },
  { id: '16Yg2ej58PKDZfQjkwrYQN_qkcA9HQWXD', category: 'motion3d', title: "Hillocks Villas — 3D", client: "Real Estate" },
  { id: '1LeT0OnSntDL9OP9ziNMThggFDwjbVzcC', category: 'motion3d', title: "Complete 3D Mapping", client: "Real Estate" },
  { id: '1rbxgqfroTUkXgyQqriLUauCgqY-LJeul', category: 'motion3d', title: "Agro — 3D Map Allocation", client: "Agro" },
  { id: '1jMjd4xVZdtImCjg9lvao0bJbiot-IXIE', category: 'motion3d', title: "Main Boulevard — 3D", client: "Real Estate" },
  { id: '1AHl2eOAk2U59aLn4t0tiMEPJvMMzwsz6', category: 'motion3d', title: "3D Map Animation", client: "Real Estate" },
  { id: '19My4uWHpJDmqZ_sEDj7d8v3JmsqgVFVU', category: 'health', title: "Medical Industry Requirements", client: "Healthcare" },
  { id: '1TF4SxQI8ZZo--1ohSe7d8moA3p2IFYXo', category: 'health', title: "Laser Hair Removal", client: "AR Clinics" },
  { id: '16TOklCzcBVzJ0BdoW9LSo1eREqRp_wpC', category: 'health', title: "HydraFacial", client: "AR Clinics" },
  { id: '1d6smPpv0qh6LlXeWn12AkLGIrKhL39Xa', category: 'health', title: "Q-Switch Laser Treatment", client: "AR Clinics" },
  { id: '1FIv2zAlJRaqPBA08CkE40Ad0gsx7IGf5', category: 'health', title: "Dr Aamer — Doctor Profile", client: "Healthcare" },
  { id: '1mx5sO666slJqLeYosZ-OzkYhWtE1nmvq', category: 'health', title: "Health-Related Tests", client: "Healthcare" },
];

export type Job = {
  id: string;
  role: string;
  company: string;
  period: string;
  current: boolean;
  points: string[];
  keyProjects?: string[];
};

export const experience: Job[] = [
  {
    id: 'floret',
    role: 'Video Editor & Motion Graphics',
    company: 'Floret Capitals Pvt. Ltd',
    period: '2026 – Present',
    current: true,
    points: [
      'Edited professional talking-head videos and financial-market content for digital platforms.',
      'Created engaging, dynamic captions and typography animations to boost engagement and retention.',
      'Designed motion graphics, animated text, visual callouts and transitions to simplify financial concepts.',
      'Enhanced storytelling through B-roll integration, sound design and professional pacing.',
      'Maintained consistent visual branding and high-quality standards across social media content.',
    ],
  },
  {
    id: 'ops-pro',
    role: 'Video Editor & Videographer',
    company: 'OPS Pro Digital Marketing Agency',
    period: '2025 – 2026',
    current: false,
    points: [
      'Produced cinematic promotional videos, documentaries and social media reels for brands and clients.',
      'Shot interviews, behind-the-scenes footage and commercial content.',
      'Created motion graphics and storytelling edits optimised for digital platforms.',
    ],
  },
  {
    id: 'neemopani',
    role: 'Videographer & Video Editor',
    company: 'Neemopani Production',
    period: '2024 – 2025',
    current: false,
    points: [
      'Produced end-to-end video content for client brands across hospitality, tourism and technology.',
      'Managed the complete workflow: pre-production, videography, lighting, directing, editing, colour grading, motion graphics and delivery.',
      'Created podcasts, multi-camera interviews, corporate films, branded content and commercials.',
      'Delivered content optimised for YouTube, Instagram, Facebook, LinkedIn and other platforms.',
    ],
    keyProjects: ['HelloSalam — Travel & Tourism, Podcast', 'E-Square Hotels — Hospitality', 'Max Holdings — IT & Corporate'],
  },
  {
    id: 'ar-clinics',
    role: 'Video Creator & Motion Graphics Editor',
    company: 'AR Clinics',
    period: '2024 – 2025',
    current: false,
    points: [
      'Produced testimonial videos, promotional campaigns and healthcare-focused digital content.',
      'Collaborated with the marketing team on content that strengthened the clinic’s online presence.',
      'Delivered content optimised for YouTube, Instagram, Facebook, LinkedIn and other platforms.',
    ],
  },
  {
    id: 'd-watson',
    role: 'Videographer & Content Editor',
    company: 'D Watson',
    period: '2021 – 2023',
    current: false,
    points: ['Produced digital content and commercial photography for social media platforms.'],
  },
  {
    id: 'oladoc',
    role: 'YouTube Video Creator & Editor',
    company: 'Oladoc',
    period: '2021 – 2023',
    current: false,
    points: [
      'Edited healthcare interviews and infotainment content for YouTube.',
      'Produced promotional videos for pharmaceutical brands including Sensodyne and Parodontax.',
    ],
  },
];

export const skills: { group: string; icon: IconName; items: string[] }[] = [
  {
    group: 'Editing & Post',
    icon: 'film',
    items: ['Cinematic Video Editing', 'Colour Grading', 'Audio Editing', 'Sound Design', 'Visual Storytelling'],
  },
  {
    group: 'Motion',
    icon: 'sparkles',
    items: ['Motion Graphics & Animation', '3D Titles & Effects', 'Map Animation', 'VFX Edits'],
  },
  {
    group: 'Production',
    icon: 'videocam',
    items: ['Videography & Photography', 'Camera Operation', 'Lighting Setup', 'Podcast Production', 'Multi-Cam Shoots'],
  },
  {
    group: 'Creative',
    icon: 'color-palette',
    items: ['Commercial & Social Media Content', 'Creative Direction', 'Branding Content', 'Team Collaboration'],
  },
];

export const tools = [
  { name: 'Premiere Pro', abbr: 'Pr' },
  { name: 'After Effects', abbr: 'Ae' },
  { name: 'Photoshop', abbr: 'Ps' },
  { name: 'Lightroom', abbr: 'Lr' },
  { name: 'Canva', abbr: 'Ca' },
  { name: 'CapCut', abbr: 'CC' },
];

export const services: { title: string; icon: IconName; description: string }[] = [
  { title: 'Video Production', icon: 'videocam', description: 'End-to-end shoots — pre-production, lighting, directing and multi-cam setups for podcasts, interviews and commercials.' },
  { title: 'Video Editing & Motion Graphics', icon: 'film', description: 'Cinematic edits, reels, talking-head videos and ads with animated captions, tracking and motion graphics.' },
  { title: 'Brand Identity & Design', icon: 'color-palette', description: 'Consistent visual branding and graphic design across every piece of content.' },
  { title: 'Photography & Cinematography', icon: 'aperture', description: 'Product shoots, commercial photography and cinematic footage, including drone shots.' },
  { title: 'Content Creation', icon: 'sparkles', description: 'Trend-based, viral-style social content — food reels, creative reels and AI-assisted edits.' },
];

export const expertise = ['Video Editing', 'Sound Design', 'Social Media Reels', 'Colour Grading', 'Tracking', 'Commercial Production', 'Motion Graphics'];

export const clients = [
  'Floret Capitals',
  'OPS Pro',
  'Neemopani',
  'HelloSalam',
  'E-Square Hotels',
  'Max Holdings',
  'AR Clinics',
  'D Watson',
  'Oladoc',
  'Sensodyne',
  'Parodontax',
  'Agro Excellence',
  'Golden Woods',
  'Saladin',
  'Z2 Eat',
  'Solar Guard',
  'WAM',
  'Regal',
  'Complete Care',
  'PakLite',
];

export const education = [
  { degree: 'Bachelor of English', school: 'Allama Iqbal Open University', period: '2021 – 2026' },
  { degree: 'IT & Web Development Course', school: 'Buraq Institute', period: '2019' },
];

export type ContactLink = { id: string; label: string; value: string; url: string; icon: IconName; copy?: string };

export const contacts: ContactLink[] = [
  { id: 'whatsapp', label: 'WhatsApp', value: '0349 3759237', url: 'https://wa.me/923493759237', icon: 'logo-whatsapp' },
  { id: 'phone', label: 'Phone', value: '0349 3759237', url: 'tel:+923493759237', icon: 'call', copy: '0349 3759237' },
  { id: 'email', label: 'Email', value: 'rasheedawais39@gmail.com', url: 'mailto:rasheedawais39@gmail.com', icon: 'mail', copy: 'rasheedawais39@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/m-awais-rasheed', url: 'https://www.linkedin.com/in/m-awais-rasheed', icon: 'logo-linkedin' },
  { id: 'drive', label: 'Full videos on Google Drive', value: 'Every project, full length', url: DRIVE_PORTFOLIO, icon: 'folder-open' },
  { id: 'web1', label: 'Portfolio website', value: 'canva.link/z7j36j6zjnygv0s', url: 'https://canva.link/z7j36j6zjnygv0s', icon: 'globe-outline' },
  { id: 'web2', label: 'Portfolio website (alt)', value: 'canva.link/krmrqt49r0yr025', url: 'https://canva.link/krmrqt49r0yr025', icon: 'globe-outline' },
];
