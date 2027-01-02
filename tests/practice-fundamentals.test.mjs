import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { buildPracticeCatalog, practiceTopicName } from "../src/lib/practice-catalog.ts";
import { validatePracticeSnapshot } from "../src/lib/practice-state.ts";
import { validateQuestionBank } from "../scripts/import-practice.mjs";

const bank = JSON.parse(readFileSync(new URL("../db/seeds/computer-fundamentals-questions.json", import.meta.url)));
const groups = new Map();
for (const [position, q] of bank.entries()) {
  const row = groups.get(q.topic) || { subject: "computer-fundamentals", topic: q.topic, position, count: 0 };
  row.count++;
  groups.set(q.topic, row);
}
const [subject] = buildPracticeCatalog([...groups.values()]);

test("the 282-question bank discovers its subject and topics entirely from question rows", () => {
  assert.equal(validateQuestionBank(bank), bank);
  assert.equal(bank.length, 282);
  assert.equal(subject.title, "Computer Fundamentals");
  assert.equal(subject.topics.length, 2);
  assert.equal(subject.topics.find((topic) => topic.key === "pyq").count, 32);
  assert.equal(subject.topics.find((topic) => topic.name === "Computer Fundamentals").count, 250);
});

test("discovered topic keys support position-preserving account saves and subject isolation", () => {
  const topic = subject.topics[0];
  const questions = bank.filter((q) => q.topic === topic.name);
  const snapshot = { version: 1, progress: { [topic.key]: { r: { [questions[0].id]: [1, 0, 0] }, h: "0" } }, view: "q", session: { kind: "practice", title: topic.label, list: questions.map((q) => q.id), i: 30, picks: { [questions[0].id]: 0 }, key: topic.key, done: false } };
  assert.deepEqual(validatePracticeSnapshot(snapshot, bank, subject.topics), snapshot);
  const invalid = structuredClone(snapshot);
  invalid.session.list[0] = "HIST01-001";
  assert.throws(() => validatePracticeSnapshot(invalid, bank, subject.topics), /Invalid practice save/);
});

test("one large topic is split by sub-topic and older saves move without losing answers", () => {
  const split = bank.map((q) => ({ ...q, topic: practiceTopicName("computer-fundamentals", q.topic, q.subtopic) }));
  const [current] = buildPracticeCatalog(bank.map((q, position) => ({ subject: "computer-fundamentals", topic: q.topic, subtopic: q.subtopic, position, count: 1 })));
  assert.equal(current.topics.length, 8);
  assert.equal(current.topics.reduce((total, topic) => total + topic.count, 0), 282);
  const oldKey = subject.topics.find((topic) => topic.key !== "pyq").key;
  const tried = bank.filter((q) => q.topic === "Computer Fundamentals");
  const session = (key, list, done = false) => ({ kind: "practice", title: "Saved", list: list.map((q) => q.id), i: 3, picks: { [list[0].id]: 1 }, key, done });
  const old = {
    version: 1, view: "q", session: session(oldKey, tried),
    progress: { [oldKey]: { r: Object.fromEntries(tried.map((q, i) => [q.id, [2, 1, i % 2]])), h: "01" } },
    sessions: { [oldKey]: session(oldKey, tried), $review: session(null, tried.slice(0, 5), true) },
  };
  const moved = validatePracticeSnapshot(old, split, current.topics);
  assert.deepEqual(Object.assign({}, ...Object.values(moved.progress).map((entry) => entry.r)), old.progress[oldKey].r);
  assert.equal(Object.keys(moved.progress).length, 7);
  assert.deepEqual(moved.session, { ...old.session, key: null });
  assert.deepEqual(moved.sessions, { $review: moved.session });
  assert.deepEqual(validatePracticeSnapshot(moved, split, current.topics), moved);
  const single = session(oldKey, tried.slice(0, 5));
  const kept = validatePracticeSnapshot({ ...old, session: single, sessions: { [oldKey]: single } }, split, current.topics);
  assert.equal(kept.session.key, current.topics[0].key);
  old.progress[oldKey].r["HIST01-001"] = [1, 1, 1];
  assert.throws(() => validatePracticeSnapshot(old, split, current.topics), /Invalid practice save/);
});
