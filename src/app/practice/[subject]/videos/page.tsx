import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import VideoList, { type VideoSection } from "@/components/practice/VideoList";
import computerFundamentals from "@/content/computer-fundamentals/videos.json";
import computerNetworks from "@/content/computer-networks/videos.json";
import computerOrganisation from "@/content/computer-organisation/videos.json";
import cppOop from "@/content/cpp-oop/videos.json";
import dbms from "@/content/dbms/videos.json";
import digitalLogic from "@/content/digital-logic/videos.json";
import dsa from "@/content/dsa/videos.json";
import generalStudies from "@/content/general-studies/videos.json";

const courses = new Map<string, { title: string; sections: VideoSection[]; note?: string; intro?: string; practiceHref?: string }>([
  ["computer-fundamentals", { title: "Computer Fundamentals", sections: computerFundamentals }],
  ["digital-logic", { title: "Digital Logic", sections: digitalLogic }],
  ["computer-organisation", { title: "Computer Organisation", sections: computerOrganisation, note: "Finish Digital Logic first." }],
  ["cpp-oop", { title: "C++ and OOP", sections: cppOop }],
  ["dsa", { title: "Data Structures and Algorithms", sections: dsa }],
  ["dbms", { title: "DBMS", sections: dbms }],
  ["computer-networks", { title: "Computer Networks", sections: computerNetworks }],
  ["general-studies", { title: "General Studies", sections: generalStudies, practiceHref: "/practice#gs-subjects", intro: "Use the General Science and Bihar History question banks for the other GS topics." }],
]);

type Props = { params: Promise<{ subject: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...courses.keys()].map((subject) => ({ subject }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject } = await params;
  const course = courses.get(subject);
  if (!course) notFound();
  return {
    title: `${course.title} Videos`,
    description: `${course.sections.flatMap((section) => section.videos).length} ${course.title} videos in study order.`,
    alternates: { canonical: `/practice/${subject}/videos` },
  };
}

const button = "inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-300 bg-white px-5 text-sm font-semibold dark:border-gray-700 dark:bg-gray-900";

export default async function SubjectVideos({ params }: Props) {
  const { subject } = await params;
  const course = courses.get(subject);
  if (!course) notFound();
  const count = course.sections.flatMap((section) => section.videos).length;
  return <main className="min-h-screen bg-[#f7f7f5] px-4 pb-20 pt-8 text-gray-900 sm:px-6 dark:bg-gray-950 dark:text-gray-100">
    <div className="mx-auto max-w-3xl">
      <nav aria-label={course.title} className="flex flex-wrap justify-between gap-3">
        <Link href="/practice" className={button}><ArrowLeft className="h-4 w-4" aria-hidden="true" />Practice subjects</Link>
        <Link href={course.practiceHref ?? `/practice/${subject}`} prefetch={false} className={button}>Question bank<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </nav>
      <header className="mt-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{course.title} videos</h1>
        <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-400">{count} videos in study order. {course.note} {course.intro ?? "Gate Smashers comes first; other channels fill the topics it doesn't cover."} Each link opens YouTube in a new tab.</p>
      </header>
      <VideoList subject={subject} sections={course.sections} />
    </div>
  </main>;
}
