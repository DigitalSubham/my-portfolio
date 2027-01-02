import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { neon } from "@neondatabase/serverless";
import nextEnv from "@next/env";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";

const root = fileURLToPath(new URL("..", import.meta.url));
const content = join(root, "src/content/dbms");

// Each video belongs to one topic: its section's topic, unless its title is listed below.
const sectionTopics = {
  basics: "fnd", "er-model": "erm", keys: "key", "relational-algebra": "ral", "sql-definition": "sqd", "sql-queries": "sqq",
  "sql-advanced": "sqj", "query-processing": "qpo", normalization: "nrm", transactions: "txn", storage: "str", "modern-databases": "adb", "db-products": "prd",
};
const videoTopics = {
  fnd: ["Codd's 12 rules"],
  qpo: ["Recursive queries", "RANK vs DENSE_RANK window functions", "ROLLUP, CUBE and GROUPING SETS"],
  prd: ["Introduction to PL/SQL", "PL/SQL programming: part 1", "PL/SQL loops", "%TYPE and %ROWTYPE", "Python and MySQL connectivity"],
  adb: ["Memory hierarchy", "Hard disk architecture", "Buffer manager", "RAID levels", "Bitmap index"],
  str: ["Distributed databases", "Two-phase commit", "SQL vs NoSQL", "Document databases", "Object-oriented databases"],
  pyq: ["DBMS and SQL: 13 revision questions", "DBMS: 30 revision questions"],
};

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug);
function toNotes(nodes) {
  return nodes.flatMap((node) => {
    if (node.type === "text") return node.value === "\n" ? [] : [node.value];
    if (node.type !== "element") return [];
    const attrs = {};
    if (node.properties.id) attrs.id = String(node.properties.id);
    if (node.tagName === "blockquote") attrs.class = "revision";
    return [{ tag: node.tagName === "blockquote" ? "aside" : node.tagName, attrs, children: toNotes(node.children) }];
  });
}

export async function buildLessons() {
  const topics = JSON.parse(await readFile(join(content, "topics.json"), "utf8"));
  const sections = JSON.parse(await readFile(join(content, "videos.json"), "utf8"));
  const videos = Object.fromEntries(topics.map((topic) => [topic.key, []]));
  for (const section of sections) for (const video of section.videos) {
    const key = Object.keys(videoTopics).find((topic) => videoTopics[topic].includes(video.title)) ?? sectionTopics[section.key];
    videos[key].push(video);
  }
  const notes = new Map();
  for (const file of (await readdir(join(content, "notes"))).filter((name) => name.endsWith(".md"))) {
    const [heading, ...body] = (await readFile(join(content, "notes", file), "utf8")).split("\n");
    const title = heading.replace(/^# /, "");
    if (!topics.some((topic) => topic.name === title)) throw new Error(`${file} does not match a DBMS topic: ${title}`);
    notes.set(title, toNotes((await processor.run(processor.parse(body.join("\n")))).children));
  }
  return topics.map((topic, position) => ({ id: topic.key, position, title: topic.name, content: { videos: videos[topic.key], notes: notes.get(topic.name) ?? [] } }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const lessons = await buildLessons();
  nextEnv.loadEnvConfig(root);
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const sql = neon(process.env.DATABASE_URL);
  await sql`INSERT INTO practice_notes (subject, id, position, title, content)
    SELECT 'dbms', id, position, title, content FROM jsonb_to_recordset(${JSON.stringify(lessons)}::jsonb) AS items(id TEXT, position INT, title TEXT, content JSONB)
    ON CONFLICT (subject, id) DO UPDATE SET position = EXCLUDED.position, title = EXCLUDED.title, content = EXCLUDED.content`;
  const rows = await sql`SELECT id, position, title, content FROM practice_notes WHERE subject = 'dbms' ORDER BY position`;
  if (!isDeepStrictEqual(rows, lessons)) throw new Error("Database verification failed: saved lessons do not match the source.");
  console.log(`Saved and verified ${lessons.length} DBMS topics with ${lessons.reduce((total, lesson) => total + lesson.content.videos.length, 0)} videos.`);
}
