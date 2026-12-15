export type ProjectStatus = 'Completed' | 'Prototype' | 'Concept';

export type ProjectCategory = 'Android' | 'Web' | 'AI' | 'Platform';

export type WireframeKind =
  | 'mobile-social'
  | 'edu-video'
  | 'ai-builder'
  | 'ai-map'
  | 'marketplace'
  | 'campus-hub';

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  problemStatement: string;
  visionAndScope: string;
  keyCapabilities: string[];
  exploredStack: string[];
  screenshotUrl: string | null;
  screenshotAlt: string;
  imageFit?: 'cover' | 'contain';
  imageSurface?: 'light' | 'dark';
  galleryImages?: Array<{
    url: string;
    alt: string;
    caption?: string;
  }>;
  githubUrl: string | null;
  liveUrl: string | null;
  apkUrl?: string | null;
  apkLabel?: string;
  socialUrl?: string | null;
  socialLabel?: string;
  wireframeKind: WireframeKind;
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface JourneyMilestone {
  step: string;
  title: string;
  description: string;
  focusTag: string;
}

export interface SocialChannel {
  id: 'email' | 'github' | 'linkedin' | 'instagram' | 'instagram-crewup';
  label: string;
  placeholderHandle: string;
  url: string | null;
  displayValue: string | null;
}
