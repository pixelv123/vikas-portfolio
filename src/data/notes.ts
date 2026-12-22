import content from './content.json';

export interface NoteItem {
  title: string;
  date: string;
  body: string;
}

export const NOTES = (content as { notes?: NoteItem[] }).notes ?? [];
