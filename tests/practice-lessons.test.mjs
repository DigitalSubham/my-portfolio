import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { buildLessons, lessonSubjects } from "../scripts/import-lessons.mjs";
import { practiceTopicName } from "../src/lib/practice-catalog.ts";
import { topics as dsaTopics } from "../src/lib/practice-quiz.ts";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

for (const subject of lessonSubjects) {
  const lessons = await buildLessons(subject);

  test(`${subject}: every topic has its videos in one place and every topic except past papers has notes`, () => {
    assert.deepEqual(lessons.map((lesson) => lesson.title), read(`../src/content/${subject}/topics.json`).map((topic) => topic.name));
    const source = read(`../src/content/${subject}/videos.json`).flatMap((section) => section.videos.map((video) => video.id));
    assert.equal(new Set(source).size, source.length);
    assert.deepEqual(lessons.flatMap((lesson) => lesson.content.videos.map((video) => video.id)).sort(), source.sort());
    for (const lesson of lessons) {
      assert.ok(lesson.content.videos.length, `${lesson.title} has no videos`);
      assert.equal(lesson.content.notes.length > 0, lesson.id !== "pyq", lesson.title);
    }
  });

  test(`${subject}: notes use only tags the reader can show and have unique headings`, () => {
    const source = readFileSync(new URL("../src/components/practice/NoteContent.tsx", import.meta.url), "utf8");
    const allowed = new Set(source.match(/new Set\(\[(.*?)\]\)/)[1].match(/\w+/g));
    for (const lesson of lessons) {
      const ids = [];
      const walk = (nodes) => { for (const node of nodes) if (typeof node !== "string") { assert.ok(allowed.has(node.tag), `${lesson.title}: ${node.tag}`); if (node.attrs.id) ids.push(node.attrs.id); walk(node.children); } };
      walk(lesson.content.notes);
      assert.equal(new Set(ids).size, ids.length, lesson.title);
    }
  });
}

test("computer-fundamentals lessons use the same topic names as its question groups", () => {
  const subtopics = ["History & pioneers", "CPU, ALU, CU and registers", "ROM types", "Output devices: printers & monitors", "Software licences", "Algorithms & flowcharts", "Security & malware"];
  assert.deepEqual(read("../src/content/computer-fundamentals/topics.json").map((topic) => topic.name), subtopics.map((subtopic) => practiceTopicName("computer-fundamentals", "Computer Fundamentals", subtopic)));
});

test("digital-logic lessons use the same topic names as its question groups", () => {
  const subtopics = ["Number systems", "Binary arithmetic & complements", "Codes", "Error detection & correction", "Boolean algebra", "Logic gates", "Canonical forms", "K-maps", "Arithmetic circuits", "Data-routing circuits", "Flip-flops", "Hazards & timing", "Logic families"];
  assert.deepEqual(read("../src/content/digital-logic/topics.json").slice(0, -1).map((topic) => topic.name), subtopics.map((subtopic) => practiceTopicName("digital-logic", "Digital Logic", subtopic)));
});

test("dsa lessons use the same keys, names and order as its question groups", () => {
  assert.deepEqual(read("../src/content/dsa/topics.json"), dsaTopics.map(({ key, name }) => ({ key, name })));
});

test("cpp-oop lessons use the same topic names as its question groups", () => {
  const subtopics = ["Header files & library functions", "C++ operators & output", "Functions in C++", "Dynamic memory", "Struct, union & enum vs class", "Constructors & destructors", "Operator overloading", "Inheritance", "Polymorphism & virtual functions", "Static, const & friend", "STL & type traits", "File handling"];
  assert.deepEqual(read("../src/content/cpp-oop/topics.json").slice(0, -1).map((topic) => topic.name), subtopics.map((subtopic) => practiceTopicName("cpp-oop", "C++ / OOP", subtopic)));
});

test("computer-networks lessons use the same topic names as its question groups", () => {
  const names = read("../src/content/computer-networks/topics.json").slice(0, -1).map((topic) => topic.name);
  assert.equal(names.length, 13);
  assert.deepEqual(names.map((name) => practiceTopicName("computer-networks", "Computer Networks", name)), names);
});

test("notes can hide answers and carry their own pictures", async () => {
  const [first] = await buildLessons("dbms");
  const all = (nodes) => nodes.flatMap((node) => typeof node === "string" ? [] : [node, ...all(node.children)]);
  const asks = all(first.content.notes).filter((node) => node.tag === "details"), pictures = all(first.content.notes).filter((node) => node.tag === "img");
  assert.ok(asks.length && pictures.length);
  for (const ask of asks) { assert.equal(ask.children[0].tag, "summary"); assert.ok(!ask.children[0].children[0].startsWith("Q:")); }
  for (const picture of pictures) { assert.match(Buffer.from(picture.attrs.src.split(",")[1], "base64").toString(), /^<svg /); assert.ok(picture.attrs.alt); }
});
