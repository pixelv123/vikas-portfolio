import type { ProjectItem } from '../types/portfolio';
import content from './content.json';

export const PROJECTS = content.projects as unknown as ProjectItem[];
