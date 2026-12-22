import type { FocusArea, SkillCategory } from '../types/portfolio';
import content from './content.json';

export const SKILL_CATEGORIES = content.skillCategories as unknown as SkillCategory[];

export const WHAT_I_BUILD = content.whatIBuild as unknown as FocusArea[];
