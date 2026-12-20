// ─────────────────────────────────────────────────────────────
// Your portfolio content lives here. Replace every placeholder
// with your own details — the screens read everything from this file.
// ─────────────────────────────────────────────────────────────

export type Project = {
  id: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  link?: string;
};

export type Job = {
  id: string;
  role: string;
  company: string;
  period: string;
  points: string[];
};

export type Education = {
  id: string;
  degree: string;
  school: string;
  period: string;
  details?: string;
};

export type Contact = {
  id: string;
  label: string;
  value: string;
  url: string; // mailto:, tel:, https:// …
};

export const profile = {
  name: 'Your Name',
  title: 'Your Title — e.g. Mobile Developer',
  tagline: 'One line about what you do and what you care about.',
  about: [
    'Write a short introduction here: who you are, where you are based and what kind of work you do.',
    'Add a second paragraph about your approach, interests, or what you are looking for next.',
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { group: 'Frameworks', items: ['React Native', 'Expo', 'React'] },
  { group: 'Tools', items: ['Git', 'Figma', 'VS Code'] },
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Project One',
    summary: 'A one-line summary of the project.',
    description:
      'Describe the problem, what you built, your role and the result. Keep it to a few sentences.',
    tech: ['React Native', 'Expo'],
    link: 'https://example.com',
  },
  {
    id: 'p2',
    title: 'Project Two',
    summary: 'A one-line summary of the project.',
    description: 'Describe the problem, what you built, your role and the result.',
    tech: ['TypeScript', 'Node.js'],
  },
  {
    id: 'p3',
    title: 'Project Three',
    summary: 'A one-line summary of the project.',
    description: 'Describe the problem, what you built, your role and the result.',
    tech: ['Python'],
  },
];

export const experience: Job[] = [
  {
    id: 'j1',
    role: 'Job Title',
    company: 'Company Name',
    period: '2024 — Present',
    points: ['What you did and its impact.', 'Another achievement.'],
  },
  {
    id: 'j2',
    role: 'Previous Job Title',
    company: 'Previous Company',
    period: '2022 — 2024',
    points: ['What you did and its impact.'],
  },
];

export const education: Education[] = [
  {
    id: 'e1',
    degree: 'Degree or Certificate',
    school: 'School or Institution',
    period: '2018 — 2022',
    details: 'Optional: focus area, honours, relevant courses.',
  },
];

export const contacts: Contact[] = [
  { id: 'email', label: 'Email', value: 'you@example.com', url: 'mailto:you@example.com' },
  { id: 'github', label: 'GitHub', value: 'github.com/your-username', url: 'https://github.com/your-username' },
  { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/your-name', url: 'https://linkedin.com/in/your-name' },
];
