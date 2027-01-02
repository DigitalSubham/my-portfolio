import type { Video } from "@/components/practice/VideoList";
import { getSql } from "./db";
import type { NoteNode } from "./history-notes";

export type TopicLesson = { id: string; title: string; videos: Video[]; hasNotes: boolean };

// Subjects that keep each topic's videos and notes together store an object in content.
// History and OOPs store a plain list of notes, so they return nothing here.
export async function getTopicLessons(subject: string): Promise<TopicLesson[]> {
  const rows = await getSql()`
    SELECT id, title, content->'videos' AS videos, content->'notes'->0 IS NOT NULL AS has_notes
    FROM practice_notes WHERE subject = ${subject} AND jsonb_typeof(content) = 'object' ORDER BY position, id
  ` as { id: string; title: string; videos: Video[]; has_notes: boolean }[];
  return rows.map(({ id, title, videos, has_notes }) => ({ id, title, videos, hasNotes: has_notes }));
}

export async function getTopicNotes(subject: string, id: string): Promise<NoteNode[] | null> {
  const [row] = await getSql()`
    SELECT content->'notes' AS notes FROM practice_notes
    WHERE subject = ${subject} AND id = ${id} AND jsonb_typeof(content) = 'object'
  ` as { notes: NoteNode[] }[];
  return row?.notes.length ? row.notes : null;
}
