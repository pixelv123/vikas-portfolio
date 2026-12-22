import type { JourneyMilestone } from '../types/portfolio';
import content from './content.json';

export const JOURNEY_MILESTONES = content.journeyMilestones as unknown as JourneyMilestone[];
