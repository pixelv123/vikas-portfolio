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
    screenshotUrl: null,
    screenshotAlt: 'CREWUP interface wireframe placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'mobile-social',
  },
  {
    slug: 'codexa',
    title: 'CodeXA',
    tagline: 'Structured video learning for app & web development',
    summary:
      'An educational platform concept focused on teaching app and website development through video courses.',
    status: 'Concept',
    categories: ['Web', 'Platform'],
    problemStatement:
      'Beginners learning Android and web development often get lost jumping between disconnected tutorials without a clear project-first progression.',
    visionAndScope:
      'CodeXA is conceived as a clean, distraction-free learning environment pairing curated video lessons with structured tracks for mobile and web creation.',
    keyCapabilities: [
      'Track-based video curriculum for Android and Web fundamentals',
      'Clean distraction-free video player layout',
      'Structured lesson milestones and notes organization',
      'Responsive experience across desktop and mobile learners',
    ],
    exploredStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    screenshotUrl: null,
    screenshotAlt: 'CodeXA educational platform wireframe placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'edu-video',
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
    screenshotUrl: null,
    screenshotAlt: 'CodeWeave AI prototype interface placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'ai-builder',
  },
  {
    slug: 'pathproof',
    title: 'PathProof',
    tagline: 'AI-assisted accessibility mapping & route clarity',
    summary:
      'An AI-assisted accessibility mapping concept focused on helping users understand usable routes.',
    status: 'Concept',
    categories: ['AI', 'Web'],
    problemStatement:
      'Standard navigation maps optimize for shortest distance or traffic, often overlooking practical accessibility details that determine whether a route is truly usable.',
    visionAndScope:
      'PathProof explores combining AI-assisted analysis with structured route metadata to highlight usable paths and surface clear accessibility insights before someone travels.',
    keyCapabilities: [
      'Accessibility-aware route evaluation concept',
      'Clear visual indicators for path usability and barriers',
      'AI-assisted summarization of route conditions',
      'Calm, high-contrast map interface prioritizing readability',
    ],
    exploredStack: ['Artificial Intelligence', 'Web Technologies', 'UI/UX Design'],
    screenshotUrl: null,
    screenshotAlt: 'PathProof accessibility mapping wireframe placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'ai-map',
  },
  {
    slug: 'sevanta',
    title: 'Sevanta',
    tagline: 'Local service provider discovery & connection marketplace',
    summary:
      'A marketplace project concept for discovering and connecting with service providers.',
    status: 'Concept',
    categories: ['Platform', 'Web'],
    problemStatement:
      'Finding trustworthy local service providers often relies on scattered word-of-mouth or cluttered directories that make comparing services difficult.',
    visionAndScope:
      'Sevanta envisions a streamlined two-sided marketplace concept connecting people looking for reliable services with local providers through clear profiles and direct inquiry flows.',
    keyCapabilities: [
      'Category-first service discovery and filtering',
      'Structured provider profiles with transparent service scope',
      'Clean request and connection workflow',
      'Mobile-friendly interface tailored for everyday local use',
    ],
    exploredStack: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    screenshotUrl: null,
    screenshotAlt: 'Sevanta marketplace wireframe placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'marketplace',
  },
  {
    slug: 'campus-copilot',
    title: 'CAMPUS COPILOT',
    tagline: 'Unified academic notices, assignments & deadline organizer',
    summary:
      'A student productivity platform concept for managing college notices, assignments, academic deadlines, and reminders.',
    status: 'Concept',
    categories: ['AI', 'Platform'],
    problemStatement:
      'College students receive notices, assignment briefs, and schedule updates across multiple chat groups and portals, making critical deadlines easy to miss.',
    visionAndScope:
      'CAMPUS COPILOT aims to centralize academic notices, assignments, and deadline reminders into a calm, structured student workspace.',
    keyCapabilities: [
      'Centralized feed for campus notices and circulars',
      'Assignment tracker with prioritized deadline timelines',
      'Smart reminders organized by course and urgency',
      'Clean student dashboard focused on zero clutter',
    ],
    exploredStack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'AI-assisted workflows'],
    screenshotUrl: null,
    screenshotAlt: 'CAMPUS COPILOT student workspace wireframe placeholder',
    githubUrl: null,
    liveUrl: null,
    wireframeKind: 'campus-hub',
  },
];
