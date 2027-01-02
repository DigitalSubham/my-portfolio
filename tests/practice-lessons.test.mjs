import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { buildLessons } from "../scripts/import-dbms-lessons.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const lessons = await buildLessons();

test("every DBMS topic has its videos in one place and every topic except past papers has notes", () => {
  const topics = read("../src/content/dbms/topics.json");
  assert.deepEqual(lessons.map((lesson) => [lesson.id, lesson.title]), topics.map((topic) => [topic.key, topic.name]));
  const source = read("../src/content/dbms/videos.json").flatMap((section) => section.videos.map((video) => video.id));
  assert.deepEqual(lessons.flatMap((lesson) => lesson.content.videos.map((video) => video.id)).sort(), source.sort());
  for (const lesson of lessons) {
    assert.ok(lesson.content.videos.length, `${lesson.title} has no videos`);
    assert.equal(lesson.content.notes.length > 0, lesson.id !== "pyq", lesson.title);
  }
});

test("notes use only tags the reader can show and have unique headings", () => {
  const source = readFileSync(new URL("../src/components/practice/NoteContent.tsx", import.meta.url), "utf8");
  const allowed = new Set(source.match(/new Set\(\[(.*?)\]\)/)[1].match(/\w+/g));
  for (const lesson of lessons) {
    const ids = [];
    const walk = (nodes) => { for (const node of nodes) if (typeof node !== "string") { assert.ok(allowed.has(node.tag), `${lesson.title}: ${node.tag}`); if (node.attrs.id) ids.push(node.attrs.id); walk(node.children); } };
    walk(lesson.content.notes);
    assert.equal(new Set(ids).size, ids.length, lesson.title);
  }
});
