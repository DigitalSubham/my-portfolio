export type PracticeQuestion = {
  id: string;
  topic: string;
  subtopic: string;
  q: string;
  opts: string[];
  ans: string;
  exp: string;
  level: number;
  type: string;
  concept?: string;
  code?: string;
  work?: string;
  why?: string[];
  tip?: string;
  sec?: string;
  unscored?: boolean;
  noteHref?: string;
  transcriptionNote?: string;
  source?: { document: string; number: number; pages: number[]; keyNumber: number; answer: string; explanation: string; originalText: string };
  [key: string]: unknown;
};

export type PracticeSession = {
  kind: "practice" | "test";
  title: string;
  list: string[];
  i: number;
  picks: Record<string, number>;
  key: string | null;
  done: boolean;
  limit?: number;
  remainingSeconds?: number;
  used?: number;
};

export type PracticeSnapshot = {
  version: 1;
  progress: Record<string, { r: Record<string, [number, number, number]>; h: string }>;
  session: PracticeSession | null;
  sessions?: Record<string, PracticeSession>;
  view: "home" | "q" | "done";
};

export function practiceSessionKey(session: Pick<PracticeSession, "kind" | "key">): string {
  return session.kind === "test" ? "$test" : session.key ?? "$review";
}

function object(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

// Saves made before a large topic was split use its old key. Move each answer to its question's
// current topic. Anything that cannot be matched is left as it is, so validation still rejects it.
function regroupSnapshot(value: Record<string, unknown>, byId: Map<string, PracticeQuestion>, keyByName: Map<string, string>): Record<string, unknown> {
  const keys = new Set(keyByName.values());
  const stale = (key: unknown) => typeof key === "string" && !keys.has(key) && !key.startsWith("$");
  const keyOf = (id: unknown) => keyByName.get(byId.get(String(id))?.topic ?? "");
  const progress = { ...value.progress as Record<string, unknown> };
  for (const [key, entry] of Object.entries(progress)) {
    if (!stale(key) || !object(entry) || !object(entry.r) || typeof entry.h !== "string" || !/^[01]{0,50}$/.test(entry.h)) continue;
    const records = Object.entries(entry.r);
    if (!records.every(([id, record]) => keyOf(id) && Array.isArray(record))) continue;
    delete progress[key];
    for (const [id, record] of records) {
      const target = keyOf(id)!, current = progress[target];
      const before = object(current) && object(current.r) ? { r: current.r, h: String(current.h) } : { r: {}, h: "" };
      if (Object.hasOwn(before.r, id)) continue;
      // The old history did not say which question each result was for, so rebuild it from last tries.
      progress[target] = { r: { ...before.r, [id]: record }, h: (before.h + ((record as unknown[])[2] ? "1" : "0")).slice(-50) };
    }
  }
  const move = (saved: unknown) => {
    if (!object(saved) || saved.kind !== "practice" || !stale(saved.key) || !Array.isArray(saved.list) || !saved.list.every(keyOf)) return saved;
    const targets = new Set(saved.list.map(keyOf));
    return { ...saved, key: targets.size === 1 ? [...targets][0] : null };
  };
  const session = move(value.session);
  if (!object(value.sessions)) return { ...value, progress, session };
  const sessions: Record<string, unknown> = {};
  const slot = (saved: unknown, key: string) => object(saved) && stale(key) ? String(saved.key ?? "$review") : key;
  // Current keys first; a moved session only replaces one that is finished.
  for (const [key, saved] of Object.entries(value.sessions).sort(([a], [b]) => Number(stale(a)) - Number(stale(b)))) {
    const moved = move(saved), target = slot(moved, key), existing = sessions[target];
    if (!object(existing) || existing.done && object(moved) && !moved.done) sessions[target] = moved;
  }
  if (session !== value.session && object(session)) sessions[String(session.key ?? "$review")] = session;
  return { ...value, progress, session, sessions };
}

export function validatePracticeSnapshot(value: unknown, questions: PracticeQuestion[], allowedTopics?: readonly { key: string; name: string }[]): PracticeSnapshot {
  const fail = (): never => { throw new Error("Invalid practice save. Reload the quiz and try again."); };
  if (!object(value) || value.version !== 1 || !object(value.progress) || !["home", "q", "done"].includes(String(value.view))) return fail();
  const byId = new Map(questions.map((question) => [question.id, question]));
  const topicKeys = new Set(allowedTopics ? allowedTopics.map((topic) => topic.key) : ["pyq", "arrays", "lists", "stacks", "queues", "trees", "sorting", "graphs", "hashing", "analysis", "paradigms"]);
  const keyByName = allowedTopics ? new Map(allowedTopics.map((topic) => [topic.name, topic.key])) : null;
  if (keyByName) value = regroupSnapshot(value, byId, keyByName);
  if (!object(value) || !object(value.progress)) return fail();
  const progress: PracticeSnapshot["progress"] = {};
  for (const [key, entry] of Object.entries(value.progress)) {
    if (!topicKeys.has(key) || !object(entry) || !object(entry.r) || typeof entry.h !== "string" || !/^[01]{0,50}$/.test(entry.h)) return fail();
    const records: Record<string, [number, number, number]> = {};
    for (const [id, record] of Object.entries(entry.r)) {
      if (!byId.has(id) || keyByName && keyByName.get(byId.get(id)!.topic) !== key || !Array.isArray(record) || record.length !== 3 ||
        !record.every(Number.isSafeInteger) || record[0] < 1 || record[0] > 1_000_000 ||
        record[1] < 0 || record[1] > record[0] || ![0, 1].includes(record[2])) return fail();
      records[id] = record as [number, number, number];
    }
    progress[key] = { r: records, h: entry.h };
  }
  function validateSession(saved: unknown): PracticeSession {
    if (!object(saved) || !["practice", "test"].includes(String(saved.kind)) ||
      typeof saved.title !== "string" || saved.title.length > 250 || !Array.isArray(saved.list) ||
      !saved.list.length || saved.list.length > questions.length || new Set(saved.list).size !== saved.list.length ||
      !saved.list.every((id) => typeof id === "string" && byId.has(id)) ||
      !Number.isInteger(saved.i) || Number(saved.i) < 0 || Number(saved.i) >= saved.list.length ||
      !object(saved.picks) || typeof saved.done !== "boolean" ||
      !(saved.key === null || typeof saved.key === "string" && topicKeys.has(saved.key))) return fail();
    const picks: Record<string, number> = {};
    for (const [id, pick] of Object.entries(saved.picks)) {
      if (!saved.list.includes(id) || !Number.isInteger(pick) || Number(pick) < 0 || Number(pick) > 4) return fail();
      picks[id] = Number(pick);
    }
    const session: PracticeSession = {
      kind: saved.kind as "practice" | "test", title: saved.title, list: saved.list as string[],
      i: Number(saved.i), picks, key: saved.key as string | null, done: saved.done,
    };
    if (saved.kind === "test") {
      if (!Number.isInteger(saved.limit) || Number(saved.limit) !== saved.list.length * 60 ||
        !Number.isInteger(saved.remainingSeconds) || Number(saved.remainingSeconds) < 0 || Number(saved.remainingSeconds) > Number(saved.limit) ||
        !Number.isInteger(saved.used) || Number(saved.used) < 0 || Number(saved.used) > Number(saved.limit)) return fail();
      session.limit = Number(saved.limit);
      session.remainingSeconds = Number(saved.remainingSeconds);
      session.used = Number(saved.used);
    }
    return session;
  }
  const session = value.session === null ? null : validateSession(value.session);
  let sessions: PracticeSnapshot["sessions"];
  if (value.sessions !== undefined) {
    if (!object(value.sessions) || Object.keys(value.sessions).length > topicKeys.size + 2) return fail();
    sessions = {};
    for (const [key, saved] of Object.entries(value.sessions)) {
      if (!topicKeys.has(key) && key !== "$test" && key !== "$review") return fail();
      const entry = validateSession(saved);
      if (practiceSessionKey(entry) !== key) return fail();
      if (entry.key && keyByName && entry.list.some((id) => keyByName.get(byId.get(id)!.topic) !== entry.key)) return fail();
      sessions[key] = entry;
    }
  }
  if (value.view !== "home" && !session || value.view === "done" && !session?.done || value.view === "q" && session?.done) return fail();
  return { version: 1, progress, session, ...(sessions ? { sessions } : {}), view: value.view as PracticeSnapshot["view"] };
}
