import { readFileSync } from "node:fs";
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
import { practiceTopicKey } from "../src/lib/practice-catalog.ts";

const root = fileURLToPath(new URL("..", import.meta.url));

// Each video belongs to one topic: its section's topic, unless its title is listed below.
const sectionTopics = {
  dbms: {
    basics: "fnd", "er-model": "erm", keys: "key", "relational-algebra": "ral", "sql-definition": "sqd", "sql-queries": "sqq",
    "sql-advanced": "sqj", "query-processing": "qpo", normalization: "nrm", transactions: "txn", storage: "str", "modern-databases": "adb", "db-products": "prd",
  },
  "computer-fundamentals": Object.fromEntries(Object.entries({
    history: "History, Generations & Types of Computers", processor: "CPU, Buses & Instruction Cycle", memory: "Memory & Storage",
    "input-output": "Input, Output & Ports", software: "Software & Operating Systems", languages: "Programming Languages & Algorithms",
    internet: "Internet, Security & File Formats",
  }).map(([section, name]) => [section, practiceTopicKey(name)])),
  "digital-logic": {
    "past-papers": "pyq",
    ...Object.fromEntries(Object.entries({
      "number-systems": "Number systems", "binary-arithmetic": "Binary arithmetic & complements", codes: "Codes", "error-detection": "Error detection & correction",
      "boolean-algebra": "Boolean algebra", "logic-gates": "Logic gates", "canonical-forms": "Canonical forms", "k-maps": "K-maps",
      "arithmetic-circuits": "Arithmetic circuits", "data-routing": "Data-routing circuits", "flip-flops": "Flip-flops",
      "counters-registers": "Counters, Registers & Sequential Design", "sequential-design": "Counters, Registers & Sequential Design", hazards: "Counters, Registers & Sequential Design",
      "memory-pld": "Memory, Logic Families & Converters", "logic-families": "Memory, Logic Families & Converters", "adc-dac": "Memory, Logic Families & Converters", multivibrators: "Memory, Logic Families & Converters",
    }).map(([section, name]) => [section, practiceTopicKey(name)])),
  },
  dsa: {
    analysis: "analysis", recurrences: "analysis", arrays: "arrays", "linked-lists": "lists", stacks: "stacks", queues: "queues", trees: "trees",
    searching: "sorting", sorting: "sorting", hashing: "hashing", graphs: "graphs", greedy: "paradigms", paradigms: "paradigms",
  },
  "cpp-oop": Object.fromEntries(Object.entries({
    basics: "C++ Basics & Data Types", operators: "C++ operators & output", functions: "Functions in C++", classes: "Classes, Objects & Structures",
    constructors: "Constructors & destructors", inheritance: "Inheritance", polymorphism: "Polymorphism & virtual functions", advanced: "Templates, STL & Modern C++",
  }).map(([section, name]) => [section, practiceTopicKey(name)])),
  "computer-networks": {
    "past-papers": "pyq",
    ...Object.fromEntries(Object.entries({
      basics: "Network basics, topologies & transmission modes", osi: "OSI & TCP/IP models", physical: "Data communication & physical layer", devices: "Transmission media & devices",
      "data-link": "Data link layer & error control", mac: "MAC protocols, Ethernet & LAN", wireless: "Wireless & mobile networks", "ip-addressing": "IPv4 addressing & subnetting",
      internet: "Internet, web & network tools", "network-layer": "Network layer, IPv6 & routing", transport: "Transport layer (TCP/UDP)", application: "Application layer protocols", security: "Network security & cryptography",
    }).map(([section, name]) => [section, practiceTopicKey(name)])),
  },
};
const videoTopics = {
  dbms: {
    fnd: ["Codd's 12 rules"],
    qpo: ["Recursive queries", "RANK vs DENSE_RANK window functions", "ROLLUP, CUBE and GROUPING SETS"],
    prd: ["Introduction to PL/SQL", "PL/SQL programming: part 1", "PL/SQL loops", "%TYPE and %ROWTYPE", "Python and MySQL connectivity"],
    adb: ["Memory hierarchy", "Hard disk architecture", "Buffer manager", "RAID levels", "Bitmap index"],
    str: ["Distributed databases", "Two-phase commit", "SQL vs NoSQL", "Document databases", "Object-oriented databases"],
    pyq: ["DBMS and SQL: 13 revision questions", "DBMS: 30 revision questions"],
  },
  "computer-fundamentals": { [practiceTopicKey("History, Generations & Types of Computers")]: ["Programming languages and their creators"] },
  "digital-logic": {},
  dsa: {
    arrays: ["Introduction to data structures"],
    graphs: ["Spanning trees", "Union-find", "Kruskal's algorithm", "Prim's algorithm", "Dijkstra's algorithm", "Dijkstra's time complexity", "Why Dijkstra fails on negative weights",
      "Bellman-Ford algorithm", "Bellman-Ford time complexity", "All-pairs shortest path", "Floyd-Warshall algorithm", "Floyd-Warshall complexity"],
    paradigms: ["Divide and conquer", "Min-max with divide and conquer", "Strassen's matrix multiplication"],
    pyq: ["C and data structures: 13 revision questions", "Algorithms: 13 revision questions", "DSA: BPSC TRE previous year questions", "Complexities of all data structures"],
  },
  "cpp-oop": {
    [practiceTopicKey("C++ Basics & Data Types")]: ["Type casting", "Reference variables", "Strings"],
    [practiceTopicKey("C++ operators & output")]: ["Scope resolution operator", "Pointer to member"],
    [practiceTopicKey("Arrays, Pointers & Dynamic Memory")]: ["Pointers", "Arrays", "Range-based for loop", "Two-dimensional arrays", "Passing arrays to functions", "Pointer arithmetic", "Constant pointer and pointer to constant",
      "Static and dynamic memory allocation", "new and delete", "malloc, for comparison with new", "Memory leaks", "Dangling pointer", "this pointer", "Smart pointers"],
    [practiceTopicKey("Functions in C++")]: ["Function overloading"],
    [practiceTopicKey("Operator overloading")]: ["Operator overloading", "Overloading ++ and --", "Overloading << and >>", "Type conversion between basic types and classes"],
    [practiceTopicKey("Static, const & friend")]: ["Static members and functions", "const objects and member functions", "mutable keyword", "Friend functions and classes"],
    [practiceTopicKey("Exceptions & File Handling")]: ["Exception handling", "Rethrowing an exception", "Stack unwinding", "File handling", "File opening modes", "Binary files", "seekg and seekp", "tellg and tellp"],
    pyq: ["C, C++ and OOP: BPSC TRE previous year questions", "Object-oriented programming: BPSC TRE MCQs"],
  },
  "computer-networks": { [practiceTopicKey("Transmission media & devices")]: ["Coaxial, twisted-pair and fibre cables", "Radio, microwave and infrared"] },
};
export const lessonSubjects = Object.keys(sectionTopics);

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug);
// Two additions to plain Markdown: "![text](img/x.svg)" stores the picture itself, and a quote starting "Q: " hides its answer until opened.
function toNotes(nodes, folder) {
  return nodes.flatMap((node) => {
    if (node.type === "text") return node.value === "\n" ? [] : [node.value];
    if (node.type !== "element") return [];
    const attrs = {};
    if (node.properties.id) attrs.id = String(node.properties.id);
    if (node.tagName === "img") {
      if (!node.properties.alt) throw new Error(`Picture needs a description: ${node.properties.src}`);
      const svg = readFileSync(join(folder, node.properties.src), "utf8");
      const [, width, height] = svg.match(/ width="(\d+)" height="(\d+)"/); // keeps the space ready, so the page does not jump
      return [{ tag: "img", attrs: { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, alt: node.properties.alt, width, height }, children: [] }];
    }
    if (node.tagName === "blockquote") attrs.class = "revision";
    const children = toNotes(node.children, folder);
    const question = children[0]?.children;
    if (node.tagName === "blockquote" && typeof question?.[0] === "string" && question[0].startsWith("Q: ")) {
      if (children.length < 2) throw new Error(`Question has no answer: ${question[0]}`);
      return [{ tag: "details", attrs: { class: "ask" }, children: [{ tag: "summary", attrs: {}, children: [question[0].slice(3), ...question.slice(1)] }, ...children.slice(1)] }];
    }
    return [{ tag: node.tagName === "blockquote" ? "aside" : node.tagName, attrs, children }];
  });
}

export async function buildLessons(subject) {
  const content = join(root, "src/content", subject);
  const topics = JSON.parse(await readFile(join(content, "topics.json"), "utf8")).map((topic) => ({ ...topic, key: topic.key ?? practiceTopicKey(topic.name) }));
  const sections = JSON.parse(await readFile(join(content, "videos.json"), "utf8"));
  const videos = Object.fromEntries(topics.map((topic) => [topic.key, []]));
  for (const section of sections) for (const video of section.videos) {
    const key = Object.keys(videoTopics[subject]).find((topic) => videoTopics[subject][topic].includes(video.title)) ?? sectionTopics[subject][section.key];
    videos[key].push(video);
  }
  const notes = new Map();
  for (const file of (await readdir(join(content, "notes"))).filter((name) => name.endsWith(".md"))) {
    const [heading, ...body] = (await readFile(join(content, "notes", file), "utf8")).split("\n");
    const title = heading.replace(/^# /, "");
    if (!topics.some((topic) => topic.name === title)) throw new Error(`${file} does not match a topic: ${title}`);
    notes.set(title, toNotes((await processor.run(processor.parse(body.join("\n")))).children, join(content, "notes")));
  }
  return topics.map((topic, position) => ({ id: topic.key, position, title: topic.name, content: { videos: videos[topic.key], notes: notes.get(topic.name) ?? [] } }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const subject = process.argv[2];
  if (!lessonSubjects.includes(subject)) throw new Error(`Usage: npm run db:lessons -- <${lessonSubjects.join("|")}>`);
  const lessons = await buildLessons(subject);
  nextEnv.loadEnvConfig(root);
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const sql = neon(process.env.DATABASE_URL);
  await sql`INSERT INTO practice_notes (subject, id, position, title, content)
    SELECT ${subject}, id, position, title, content FROM jsonb_to_recordset(${JSON.stringify(lessons)}::jsonb) AS items(id TEXT, position INT, title TEXT, content JSONB)
    ON CONFLICT (subject, id) DO UPDATE SET position = EXCLUDED.position, title = EXCLUDED.title, content = EXCLUDED.content`;
  const rows = await sql`SELECT id, position, title, content FROM practice_notes WHERE subject = ${subject} ORDER BY position`;
  if (!isDeepStrictEqual(rows, lessons)) throw new Error("Database verification failed: saved lessons do not match the source.");
  console.log(`Saved and verified ${lessons.length} ${subject} topics with ${lessons.reduce((total, lesson) => total + lesson.content.videos.length, 0)} videos.`);
}
