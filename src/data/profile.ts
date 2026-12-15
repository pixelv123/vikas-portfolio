import type { SocialChannel } from '../types/portfolio';

export const PROFILE = {
  name: 'Vikas Choudhary',
  initials: 'VC',
  profession: 'Student Developer & Aspiring Tech Entrepreneur',
  education: 'BCA in Artificial Intelligence & Data Science',
  university: 'Vivekananda Global University (VGU), Jaipur, Rajasthan, India',
  department: 'Department of Computer Science and Applications (CSA)',
  location: 'Jaipur, India',
  availabilityBadge: 'Exploring & building · Open to product collaborations',
  heroHeading: 'Building Digital Experiences That Matter.',
  heroSubheading:
    "I'm Vikas Choudhary — a student developer exploring Android, Web, AI and innovative digital products.",
  heroIntro:
    'Focused on crafting thoughtful Android applications, modern web interfaces, and AI-driven product concepts from Jaipur.',
  positioningQuote:
    "I don't just learn technology. I use it to build products, solve problems, and turn ideas into reality.",
  interests: [
    'Android Development',
    'Web Development',
    'Artificial Intelligence',
    'UI/UX Design',
    'Software Development',
    'Entrepreneurship',
  ],
  // Replace null with '/images/profile.jpg' after adding your photo inside public/images/
  profileImageUrl: '/images/profile.jpg' as string | null,
  profileImageAlt: 'Vikas Choudhary — Student Developer & Aspiring Tech Entrepreneur',
  aboutParagraphs: [
    'My curiosity in technology started with wondering how everyday apps and websites actually work behind the screen. Over time, that curiosity grew into writing code, designing interfaces, and turning rough ideas into functional prototypes.',
    'Currently pursuing a BCA in Artificial Intelligence & Data Science within the Department of Computer Science and Applications (CSA) at Vivekananda Global University (VGU), Jaipur, I spend my time bridging classroom fundamentals with hands-on software creation.',
    'I enjoy building across Android and the web — from crafting declarative Jetpack Compose screens to designing clean, responsive web experiences. Alongside core engineering, I actively experiment with AI-assisted workflows and emerging technologies to see how intelligent software can simplify real everyday workflows.',
    'My long-term goal goes beyond writing code for assignments: I aspire to build independent, purposeful digital products that solve practical problems with clarity, speed, and thoughtful UI/UX design.',
  ],
  // Optional: Add a FormSubmit, Formspree, or Web3Forms endpoint to enable live email delivery.
  // First live submission from your deployed domain sends a one-time activation email to confirm delivery.
  contactFormEndpoint: 'https://formsubmit.co/ajax/vikasjaatvikasjaat9024@gmail.com' as string | null,
} as const;

// Fill in your verified links and handles below before deployment.
// Keeping an entry as null renders a transparent "Placeholder — pending update" state instead of a broken link.
export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'email',
    label: 'Email',
    placeholderHandle: 'Add your email in src/data/profile.ts',
    url: 'mailto:vikasjaatvikasjaat9024@gmail.com',
    displayValue: 'E-mail',
  },
  {
    id: 'github',
    label: 'GitHub',
    placeholderHandle: 'Add your GitHub URL in src/data/profile.ts',
    url: 'https://github.com/pixelv123',
    displayValue: 'GitHub',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    placeholderHandle: 'Not Available',
    url: null,
    displayValue: null,
  },
  {
    id: 'instagram',
    label: 'Instagram (Personal)',
    placeholderHandle: 'Add your Instagram URL in src/data/profile.ts',
    url: 'https://www.instagram.com/vikas_jaat2o?lqvp=YmNqcHppdTk5eW50',
    displayValue: 'Instagram',
  },
  {
    id: 'instagram-crewup',
    label: 'Instagram (BUSINESS)',
    placeholderHandle: 'Add CREWUP Instagram URL in src/data/profile.ts',
    url: 'https://www.instagram.com/crewup_official1?lqvp=OGxodjVqeDFtcDEw',
    displayValue: 'Instagram For Business',
  },
];
