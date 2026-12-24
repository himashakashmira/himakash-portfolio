export type SkillCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'database'
  | 'tools_design';

export type SkillOrbSize = 'lg' | 'md' | 'sm';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  accentColor: string;
  iconKey: string;
  size: SkillOrbSize;
}

export interface SkillCategoryMeta {
  id: Exclude<SkillCategoryId, 'all'>;
  label: string;
  shortLabel: string;
  mobileLabel: string;
  description: string;
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    mobileLabel: 'Frontend Development',
    description: 'Crafting responsive, interactive interfaces and modern component systems',
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    mobileLabel: 'Backend Development',
    description: 'Engineering reliable server logic, OOP architecture, and RESTful APIs',
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    shortLabel: 'Mobile',
    mobileLabel: 'Mobile Development',
    description: 'Building cross-platform and native Android mobile experiences',
  },
  {
    id: 'database',
    label: 'Database & Backend Services',
    shortLabel: 'Databases',
    mobileLabel: 'Database & Cloud',
    description: 'Relational, NoSQL, and cloud-hosted real-time data platforms',
  },
  {
    id: 'tools_design',
    label: 'Tools & Design',
    shortLabel: 'Tools & Design',
    mobileLabel: 'Tools & Design',
    description: 'Version control, prototyping, UI/UX design, and responsive web craft',
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend Development
  { name: 'HTML', category: 'frontend', accentColor: '#E34F26', iconKey: 'html', size: 'md' },
  { name: 'CSS', category: 'frontend', accentColor: '#1572B6', iconKey: 'css', size: 'md' },
  { name: 'JavaScript', category: 'frontend', accentColor: '#F7DF1E', iconKey: 'javascript', size: 'lg' },
  { name: 'TypeScript', category: 'frontend', accentColor: '#3178C6', iconKey: 'typescript', size: 'lg' },
  { name: 'React', category: 'frontend', accentColor: '#61DAFB', iconKey: 'react', size: 'lg' },
  { name: 'Tailwind CSS', category: 'frontend', accentColor: '#38BDF8', iconKey: 'tailwind', size: 'md' },

  // Backend Development
  { name: 'Java', category: 'backend', accentColor: '#F89820', iconKey: 'java', size: 'lg' },
  { name: 'Python', category: 'backend', accentColor: '#3776AB', iconKey: 'python', size: 'lg' },
  { name: 'Node.js', category: 'backend', accentColor: '#5FA04E', iconKey: 'nodejs', size: 'lg' },
  { name: 'Express.js', category: 'backend', accentColor: '#E2E8F0', iconKey: 'express', size: 'md' },
  { name: 'REST APIs', category: 'backend', accentColor: '#A855F7', iconKey: 'rest', size: 'sm' },

  // Mobile Development
  { name: 'React Native', category: 'mobile', accentColor: '#38BDF8', iconKey: 'reactnative', size: 'lg' },
  { name: 'Android Development', category: 'mobile', accentColor: '#3DDC84', iconKey: 'android', size: 'md' },

  // Database & Backend Services
  { name: 'MySQL', category: 'database', accentColor: '#4479A1', iconKey: 'mysql', size: 'lg' },
  { name: 'MongoDB', category: 'database', accentColor: '#47A248', iconKey: 'mongodb', size: 'lg' },
  { name: 'Firebase', category: 'database', accentColor: '#FFCA28', iconKey: 'firebase', size: 'md' },
  { name: 'Supabase', category: 'database', accentColor: '#3ECF8E', iconKey: 'supabase', size: 'md' },

  // Tools & Design
  { name: 'Git', category: 'tools_design', accentColor: '#F05032', iconKey: 'git', size: 'md' },
  { name: 'GitHub', category: 'tools_design', accentColor: '#F8FAFC', iconKey: 'github', size: 'lg' },
  { name: 'VS Code', category: 'tools_design', accentColor: '#007ACC', iconKey: 'vscode', size: 'md' },
  { name: 'Figma', category: 'tools_design', accentColor: '#F24E1E', iconKey: 'figma', size: 'lg' },
  { name: 'UI/UX Design', category: 'tools_design', accentColor: '#C084FC', iconKey: 'uiux', size: 'md' },
  { name: 'Responsive Web Design', category: 'tools_design', accentColor: '#818CF8', iconKey: 'responsive', size: 'sm' },
];
