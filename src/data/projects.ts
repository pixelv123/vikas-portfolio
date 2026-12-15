import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'crewup',
    title: 'CREWUP',
    tagline: 'Teammate discovery, private communication & group collaboration',
    summary:
      'A social platform concept focused on helping people find teammates, communicate privately, and create groups.',
    status: 'Concept',
    categories: ['Android', 'Platform'],
    problemStatement:
      'Builders, students, and creators often struggle to find reliable teammates with complementary skills and keep small-group communication organized away from noisy public feeds.',
    visionAndScope:
      'CREWUP explores an intent-driven social space where individuals can discover collaborators based on shared project goals, message privately, and spin up focused team rooms.',
    keyCapabilities: [
      'Skill and interest-based teammate discovery flows',
      'Private one-to-one messaging architecture',
      'Focused group creation for hackathons and product builds',
      'Minimalist mobile-first user experience',
    ],
    exploredStack: ['Kotlin', 'Android Studio', 'Firebase', 'UI/UX Prototyping'],
    screenshotUrl: 'https://i.ibb.co/5VZZrhP/c7227fbd345f.png',
    screenshotAlt: 'CREWUP logo and brand preview',
    imageFit: 'contain',
    imageSurface: 'light',
    githubUrl: null,
    liveUrl: null,
    apkUrl: 'https://github.com/pixelv123/CREWUP/releases/download/CREWUP.apk/CREWUP_1.0.0.apk',
    apkLabel: 'Download APK (v1.0.0)',
    socialUrl: 'https://www.instagram.com/crewup_official1?lqvp=OGxodjVqeDFtcDEw',
    socialLabel: '@crewup_official1',
    wireframeKind: 'mobile-social',
  },
  {
    slug: 'codeweave-ai',
    title: 'CodeWeave AI',
    tagline: 'AI-assisted application development environment',
    summary: 'An AI-powered application development project.',
    status: 'Prototype',
    categories: ['Android', 'AI'],
    problemStatement:
      'Turning an app idea into structured code and UI screens involves repetitive boilerplate that slows down early experimentation and solo builders.',
    visionAndScope:
      'CodeWeave AI is an experimental prototype exploring how AI-assisted workflows can help structure, generate, and iterate on application code and interfaces faster.',
    keyCapabilities: [
      'Prompt-driven project scaffolding and UI exploration',
      'Structured code generation and iterative refinement flow',
      'Developer-focused interface designed around fast experimentation',
      'Modular architecture bridging AI workflows with app creation',
    ],
    exploredStack: ['Kotlin', 'Java', 'Android Studio', 'AI-assisted workflows'],
    screenshotUrl: 'https://i.ibb.co/zTfYW0f6/5bdda1a7bc25.jpg',
    screenshotAlt: 'CodeWeave AI brand icon preview',
    imageFit: 'contain',
    imageSurface: 'dark',
    githubUrl: null,
    liveUrl: null,
    apkUrl: 'https://github.com/nova-software9024/NOVACodeAI01.in/releases/download/CodeWeaveAI_7.32.apk/CodeWeaveAI_7.32.apk',
    apkLabel: 'Download APK (v7.32)',
    wireframeKind: 'ai-builder',
  },
];
