import type { SocialChannel } from '../types/portfolio';
import content from './content.json';

// Content lives in content.json so it can be edited from the admin panel
// (public/admin.html), which commits changes back to this repository.
export const PROFILE = content.profile;

export const SOCIAL_CHANNELS = content.socialChannels as unknown as SocialChannel[];
