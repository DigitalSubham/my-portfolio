import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getPracticeQuestions } from "@/lib/practice-db";
import { getPracticeSubject } from "@/lib/practice-subjects";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store" };
// The bank is over 1 MB and rarely changes, so the browser keeps it. Edited questions appear within an hour.
const bankHeaders = { "Cache-Control": "private, max-age=3600, stale-while-revalidate=604800" };

export async function GET(_request: Request, context: { params: Promise<{ subject: string }> }) {
  const { subject } = await context.params;
  if (!await getCurrentAdmin()) return NextResponse.json({ error: "Sign in to practise and save your progress." }, { status: 401, headers });
  try {
    if (!await getPracticeSubject(subject)) return NextResponse.json({ error: "Unknown practice subject." }, { status: 404, headers });
    return NextResponse.json({ questions: await getPracticeQuestions(subject) }, { headers: bankHeaders });
  } catch (error) {
    console.error("Unable to load practice questions.", error);
    return NextResponse.json({ error: "Questions could not be loaded. Please try again." }, { status: 503, headers });
  }
}
