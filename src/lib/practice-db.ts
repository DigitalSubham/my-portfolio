import { getSql } from "./db";
import { practiceTopicName } from "./practice-catalog";
import type { PracticeQuestion } from "./practice-state";

export async function getPracticeQuestions(subject = "dsa"): Promise<PracticeQuestion[]> {
  const rows = await getSql()`SELECT data FROM practice_questions WHERE subject = ${subject} ORDER BY position, id` as { data: PracticeQuestion }[];
  if (!rows.length) throw new Error("This question bank has not been imported.");
  return rows.map(({ data }) => ({ ...data, topic: practiceTopicName(subject, data.topic, data.subtopic) }));
}
