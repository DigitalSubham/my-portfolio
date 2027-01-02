import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import NoteContent from "@/components/practice/NoteContent";
import ReadingTools from "@/components/practice/ReadingTools";
import TopicVideos from "@/components/practice/TopicVideos";
import { noteText } from "@/lib/history-notes";
import { getTopicLessons, getTopicNotes } from "@/lib/practice-lessons";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ subject: string; topic: string }> };
const lessonsOf = cache(getTopicLessons);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject, topic } = await params;
  const lesson = (await lessonsOf(subject)).find((entry) => entry.id === topic && entry.hasNotes);
  if (!lesson) notFound();
  return { title: `${lesson.title} Notes`, description: `${lesson.title}: notes in simple English with examples and quick revision.`, alternates: { canonical: `/practice/${subject}/notes/${topic}` } };
}

export default async function TopicNotesPage({ params }: Props) {
  const { subject, topic } = await params;
  const [lessons, notes] = await Promise.all([lessonsOf(subject), getTopicNotes(subject, topic)]);
  const readable = lessons.filter((entry) => entry.hasNotes);
  const index = readable.findIndex((entry) => entry.id === topic);
  if (!notes || index < 0) notFound();
  const lesson = readable[index], previous = readable[index - 1], next = readable[index + 1];
  const contents = notes.flatMap((node) => typeof node !== "string" && node.tag === "h2" ? [<a key={node.attrs.id} href={`#${node.attrs.id}`}>{noteText(node)}</a>] : []);
  const practise = `/practice/${subject}?topic=${topic}`;
  return <main className="reader-container">
    <nav className="reader-bar" aria-label="Topic"><Link href={`/practice/${subject}`} prefetch={false}><ArrowLeft size={17} />All topics</Link><div><ReadingTools key={topic} chapter={topic} subject={subject} /><Link className="reader-button" href={practise} prefetch={false}>Practise<ArrowRight size={17} /></Link></div></nav>
    <header className="reader-heading"><p className="reader-eyebrow">Topic {index + 1} of {readable.length}</p><h1>{lesson.title}</h1></header>
    <div className="topic-actions"><TopicVideos subject={subject} videos={lesson.videos} /></div>
    <div className="reading-layout"><aside className="reading-sidebar"><p className="reader-eyebrow desktop-contents">On this page</p><nav className="desktop-contents" aria-label="On this page">{contents}</nav><details className="mobile-contents"><summary>On this page</summary><nav aria-label="On this page">{contents}</nav></details></aside>
      <div><article id={`${subject}-note`} className="note-body"><NoteContent nodes={notes} /></article>
        <p><Link className="reader-button" href={practise} prefetch={false}>Practise questions on this topic<ArrowRight size={17} /></Link></p>
        <nav className="chapter-pagination" aria-label="More topics">{previous ? <Link className="reader-button" href={`/practice/${subject}/notes/${previous.id}`}><ArrowLeft size={17} />{previous.title}</Link> : <span />}{next && <Link className="reader-button" href={`/practice/${subject}/notes/${next.id}`}>{next.title}<ArrowRight size={17} /></Link>}</nav>
      </div>
    </div>
  </main>;
}
