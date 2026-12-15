import type { FocusArea, SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages I write and learn with',
    items: [
      { name: 'Kotlin', context: 'Primary language for modern Android apps' },
      { name: 'Java', context: 'Object-oriented foundations & JVM ecosystem' },
      { name: 'C', context: 'Core programming logic & memory fundamentals' },
      { name: 'JavaScript', context: 'Interactive web interfaces & app logic' },
    ],
  },
  {
    id: 'app-development',
    title: 'App Development',
    subtitle: 'Native Android architecture & cloud integration',
    items: [
      { name: 'Android Studio', context: 'IDE, layout inspection & APK debugging' },
      { name: 'Jetpack Compose', context: 'Declarative Material & modern UI flows' },
      { name: 'Firebase', context: 'Authentication, realtime data & backend services' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Clean, accessible & responsive browser experiences',
    items: [
      { name: 'HTML', context: 'Semantic document structure & accessibility' },
      { name: 'CSS', context: 'Modern layouts, glass surfaces & motion' },
      { name: 'JavaScript', context: 'Client-side state & dynamic interactions' },
      { name: 'Responsive Web Design', context: 'Mobile-first fluid layouts across viewports' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Daily workflow & AI-assisted building stack',
    items: [
      { name: 'GitHub', context: 'Version control, repositories & collaboration' },
      { name: 'VS Code', context: 'Web development & rapid code editing' },
      { name: 'Android Studio', context: 'Native mobile builds & emulator testing' },
      { name: 'AI-assisted development tools', context: 'Prototyping, debugging & idea iteration' },
    ],
  },
];

export const WHAT_I_BUILD: FocusArea[] = [
  {
    id: 'android-apps',
    title: 'Android Application Development',
    description:
      'Exploring and building native Android experiences with Kotlin, Jetpack Compose, and Firebase — focused on clean navigation, smooth performance, and practical daily utility.',
    tags: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Firebase'],
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    description:
      'Crafting minimalist, responsive web interfaces that prioritize speed, readability, and intentional visual hierarchy across mobile, tablet, and desktop screens.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description:
      'Designing calm, intuitive product flows inspired by clarity and precision — reducing friction through thoughtful typography, spacing, and subtle micro-interactions.',
    tags: ['Product Flows', 'Wireframing', 'Design Systems', 'Accessibility'],
  },
  {
    id: 'ai-solutions',
    title: 'AI-powered Digital Solutions',
    description:
      'Connecting my BCA AI & Data Science studies with product thinking to prototype intelligent tools for code creation, accessibility guidance, and student productivity.',
    tags: ['Applied AI', 'Automation', 'Product Prototypes', 'Data Thinking'],
  },
];
