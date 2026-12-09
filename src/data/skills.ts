export type SkillCategoryId =
  | 'all'
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools'
  | 'design';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  accentColor: string;
  iconKey: string;
}

export interface SkillCategoryMeta {
  id: Exclude<SkillCategoryId, 'all'>;
  label: string;
  description: string;
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core languages for algorithms, OOP, and full-stack engineering',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Modern web & mobile interfaces with responsive styling',
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Server-side architecture and scalable RESTful APIs',
  },
  {
    id: 'database',
    label: 'Databases',
    description: 'Relational, NoSQL, and cloud-native data platforms',
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Version control, containers, and modern developer tooling',
  },
  {
    id: 'design',
    label: 'Design',
    description: 'UI/UX craft, Figma, creative media, and problem solving',
  },
];

export const SKILLS: SkillItem[] = [
  // Programming Languages
  { name: 'Java', category: 'programming', accentColor: '#F89820', iconKey: 'java' },
  { name: 'JavaScript', category: 'programming', accentColor: '#F7DF1E', iconKey: 'javascript' },
  { name: 'TypeScript', category: 'programming', accentColor: '#3178C6', iconKey: 'typescript' },
  { name: 'Python', category: 'programming', accentColor: '#3776AB', iconKey: 'python' },

  // Frontend Development
  { name: 'React.js', category: 'frontend', accentColor: '#61DAFB', iconKey: 'react' },
  { name: 'React Native', category: 'frontend', accentColor: '#38BDF8', iconKey: 'reactnative' },
  { name: 'HTML5', category: 'frontend', accentColor: '#E34F26', iconKey: 'html5' },
  { name: 'CSS3', category: 'frontend', accentColor: '#1572B6', iconKey: 'css3' },
  { name: 'Tailwind CSS', category: 'frontend', accentColor: '#38BDF8', iconKey: 'tailwind' },

  // Backend Development
  { name: 'Node.js', category: 'backend', accentColor: '#5FA04E', iconKey: 'nodejs' },
  { name: 'Express.js', category: 'backend', accentColor: '#E2E8F0', iconKey: 'express' },
  { name: 'REST APIs', category: 'backend', accentColor: '#A855F7', iconKey: 'rest' },

  // Database Technologies
  { name: 'MySQL', category: 'database', accentColor: '#4479A1', iconKey: 'mysql' },
  { name: 'MongoDB', category: 'database', accentColor: '#47A248', iconKey: 'mongodb' },
  { name: 'Firebase', category: 'database', accentColor: '#FFCA28', iconKey: 'firebase' },
  { name: 'Supabase', category: 'database', accentColor: '#3ECF8E', iconKey: 'supabase' },

  // Tools & Development Environment
  { name: 'Git', category: 'tools', accentColor: '#F05032', iconKey: 'git' },
  { name: 'GitHub', category: 'tools', accentColor: '#F8FAFC', iconKey: 'github' },
  { name: 'VS Code', category: 'tools', accentColor: '#007ACC', iconKey: 'vscode' },
  { name: 'Docker', category: 'tools', accentColor: '#2496ED', iconKey: 'docker' },

  // Design & Other Skills
  { name: 'UI/UX Design', category: 'design', accentColor: '#C084FC', iconKey: 'uiux' },
  { name: 'Figma', category: 'design', accentColor: '#F24E1E', iconKey: 'figma' },
  { name: 'Graphic Design', category: 'design', accentColor: '#EC4899', iconKey: 'graphic' },
  { name: 'Image Editing', category: 'design', accentColor: '#38BDF8', iconKey: 'imageedit' },
  { name: 'Video Editing', category: 'design', accentColor: '#F59E0B', iconKey: 'videoedit' },
  { name: 'Responsive Web Design', category: 'design', accentColor: '#818CF8', iconKey: 'responsive' },
  { name: 'Object-Oriented Programming', category: 'design', accentColor: '#38BDF8', iconKey: 'oop' },
  { name: 'Problem Solving', category: 'design', accentColor: '#A855F7', iconKey: 'problem' },
];
