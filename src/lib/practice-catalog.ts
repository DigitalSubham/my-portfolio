import { createHash } from "node:crypto";

export type PracticeTopic = { key: string; name: string; label: string; note?: string; count?: number };
export type PracticeSubject = {
  slug: string; title: string; eyebrow: string; description: string;
  topics: PracticeTopic[]; notesHref?: string; formatNote?: string;
  notesLabel?: string; videosHref?: string; optionsNote?: string; sourceNote?: string;
  // Videos, notes and questions are listed together under each topic.
  combined?: boolean;
  questionCount?: number;
};
export type PracticeTopicRow = { subject: string; topic: string; count: number | string; position: number; subtopic?: string | null };

export function isPracticeSubjectSlug(value: string): boolean {
  return value.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.exec(value)?.[0] === value;
}

export function practiceTopicKey(name: string): string {
  if (name === "Past Papers (TRE 1-3)") return "pyq";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "topic";
  // The suffix keeps keys stable when different names have the same slug.
  return `${slug}-${createHash("sha256").update(name).digest("hex").slice(0, 12)}`;
}

// These banks were imported with one topic for the whole subject. Their sub-topics become the
// topics here; small ones are grouped. A sub-topic missing from a group is a topic by itself.
const topicGroups: Record<string, Record<string, string[]>> = {
  "computer-networks": {}, "computer-organisation": {}, java: {}, "operating-system": {}, "software-engineering": {},
  "c-language": {
    "C Basics, Data Types & Input/Output": ["History, features & program structure", "Tokens, keywords, identifiers & constants", "Data types, sizes, ranges & format specifiers", "Basic input/output"],
    "Operators & Type Conversion": ["Operators", "Precedence & associativity", "Type conversion & casting"],
    "Decisions & Loops": ["Decision making", "Loops & jump statements"],
    "Functions, Recursion & Storage Classes": ["Functions & recursion", "Storage classes, scope & lifetime"],
    "Preprocessor & Library Functions": ["Preprocessor & macros", "Header files & library functions"],
    "Arrays & Strings": ["Arrays", "Multidimensional arrays", "Strings"],
    "Pointers": ["Pointer basics", "Advanced pointers"],
    "Dynamic Memory & Memory Layout": ["Dynamic memory allocation", "Memory layout"],
    "Structures, Unions & Enumerations": ["Structures", "Unions", "Enumerations & typedef", "Bit fields"],
    "Files & Command-Line Arguments": ["File handling", "Command-line arguments"],
    "Errors, Standards & Mixed Practice": ["Errors & program behaviour", "C vs C++ & C standards", "Mixed tricky practice"],
  },
  "computer-fundamentals": {
    "History, Generations & Types of Computers": ["History & pioneers", "Generations of computers", "Language & OS creators", "Types of computers & supercomputers", "Analog vs digital signals"],
    "CPU, Buses & Instruction Cycle": ["CPU, ALU, CU and registers", "Buses, instruction cycle & architecture"],
    "Memory & Storage": ["Memory hierarchy, cache & RAM", "ROM types", "Secondary storage & capacities", "Memory units & conversions"],
    "Input, Output & Ports": ["Input devices & special readers", "Output devices: printers & monitors", "Ports, keyboard & I/O both ways"],
    "Software & Operating Systems": ["Software types", "Software licences", "Operating system basics"],
    "Programming Languages & Algorithms": ["Translators & program flow", "Language generations & levels", "Algorithms & flowcharts"],
    "Internet, Security & File Formats": ["Internet & web basics", "Security & malware", "File formats & abbreviations"],
  },
  "cpp-oop": {
    "C++ Basics & Data Types": ["C++ basics & C vs C++", "Data types, references & strings", "Header files & library functions"],
    "Arrays, Pointers & Dynamic Memory": ["Arrays, strings, pointers & this", "Dynamic memory", "Structures, pointers & 2-D arrays in C++"],
    "Classes, Objects & Structures": ["OOP concepts, classes & objects", "Struct, union & enum vs class"],
    "Templates, STL & Modern C++": ["Templates", "STL & type traits", "Modern C++ (C++11 and later)", "Data structures in C++"],
    "Exceptions & File Handling": ["Exception handling", "File handling"],
  },
  "digital-logic": {
    "Counters, Registers & Sequential Design": ["Counters & registers", "Sequential circuit design", "Hazards & timing"],
    "Memory, Logic Families & Converters": ["Memory & programmable logic", "Logic families", "ADC & DAC", "Multivibrators & 555 timer"],
  },
};

export function practiceTopicName(subject: string, topic: string, subtopic?: string | null): string {
  if (!subtopic || topic.startsWith("Past Papers")) return topic;
  if (subject === "general-science") return `${topic}: ${subtopic}`;
  if (!Object.hasOwn(topicGroups, subject)) return topic;
  return Object.entries(topicGroups[subject]).find(([, subtopics]) => subtopics.includes(subtopic))?.[0] ?? subtopic;
}

export function buildPracticeCatalog(rows: PracticeTopicRow[], legacy: readonly PracticeSubject[] = []): PracticeSubject[] {
  const subjects = new Map<string, PracticeSubject>();
  for (const row of rows) {
    if (!isPracticeSubjectSlug(row.subject) || typeof row.topic !== "string" || !row.topic.trim()) continue;
    const count = Number(row.count);
    if (!Number.isSafeInteger(count) || count < 1) continue;
    const previous = legacy.find((subject) => subject.slug === row.subject);
    let subject = subjects.get(row.subject);
    if (!subject) {
      const title = row.subject.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
      subject = {
        slug: row.subject, title, eyebrow: "Practice · Question bank", description: "",
        sourceNote: "Questions, answers and explanations follow the imported question bank. This is a practice resource, not an official answer key.",
        ...previous, topics: [], questionCount: 0,
      };
      subjects.set(row.subject, subject);
    }
    const name = practiceTopicName(row.subject, row.topic, row.subtopic);
    const added = subject.topics.find((topic) => topic.name === name);
    if (added) added.count! += count;
    else subject.topics.push({ key: practiceTopicKey(name), name, label: name, ...previous?.topics.find((topic) => topic.name === name), count });
    subject.questionCount! += count;
  }
  return [...subjects.values()].map((subject) => ({
    ...subject,
    description: subject.description || `${subject.questionCount} questions across ${subject.topics.length} ${subject.topics.length === 1 ? "topic" : "topics"}, with explanations, timed tests and saved progress.`,
  }));
}

const gsOrder = ["general-science", "history"];
// These six hold 256 of the 310 computer questions in the TRE 1-3 papers.
const importantOrder = ["dbms", "digital-logic", "dsa", "cpp-oop", "computer-networks", "computer-fundamentals"];
const computerOrder = ["computer-organisation", "operating-system", "c-language", "oops", "java", "software-engineering"];

// Subjects missing from every list appear at the end of the other computer subjects, so an import is never hidden.
export function groupPracticeSubjects(subjects: readonly PracticeSubject[]) {
  const pick = (order: string[]) => order.flatMap((slug) => subjects.filter((subject) => subject.slug === slug));
  const known = new Set([...gsOrder, ...importantOrder, ...computerOrder]);
  return [
    { key: "important", title: "Most important", note: "About 83% of the computer questions in the TRE 1–3 papers. Start with number 1.", subjects: pick(importantOrder) },
    { key: "computer", title: "Other computer subjects", note: "In study order, after the most important ones.", subjects: [...pick(computerOrder), ...subjects.filter((subject) => !known.has(subject.slug))] },
    { key: "gs", title: "General Studies", note: "For the GS paper.", videosHref: "/practice/general-studies/videos", subjects: pick(gsOrder) },
  ].filter((group) => group.subjects.length > 0);
}
