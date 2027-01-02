import { ArrowRight, BookOpenCheck, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import { getPortfolioData } from "@/lib/db";
import { groupPracticeSubjects } from "@/lib/practice-catalog";
import { getPracticeSubjects } from "@/lib/practice-subjects";
import { toPageNavItems } from "@/lib/nav";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { site, seo } = await getPortfolioData();
  const title = `Practice | ${site.name}`;
  const description = "Practice resources and question banks by Subham Kumar.";

  return {
    title: "Practice",
    description,
    alternates: {
      canonical: `${site.siteUrl}/practice`,
    },
    openGraph: {
      title,
      description,
      url: `${site.siteUrl}/practice`,
      images: [seo.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [seo.twitterImage],
    },
  };
}

export default async function PracticePage() {
  const [{ site, navItems, socials }, practiceSubjects] = await Promise.all([getPortfolioData(), getPracticeSubjects()]);

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar site={site} navItems={toPageNavItems(navItems)} />
      <main className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-gray-300 bg-white px-5 text-sm font-semibold transition-colors hover:border-gray-950 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-white"
          >
            Back to portfolio
          </Link>

          <header className="mt-12 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
              Practice
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-gray-950 dark:text-white">
              Practice resources
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
              Subject-wise notes, question banks and revision.
            </p>
          </header>

          {groupPracticeSubjects(practiceSubjects).map((group, groupIndex) => (
          <details key={group.key} open={groupIndex === 0} className="group mt-10 border-t border-gray-200 pt-6 dark:border-gray-800">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
            <h2 id={`${group.key}-subjects`} className="min-w-0 flex-1 scroll-mt-28 text-3xl font-semibold tracking-tight text-gray-950 dark:text-white">{group.title}<span className="mt-1 block text-sm font-normal tracking-normal text-gray-500 dark:text-gray-400">{group.subjects.length} subjects</span></h2>
              <ChevronDown className="h-6 w-6 shrink-0 text-gray-500 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{group.note}</p>
            {"videosHref" in group && <Link href={group.videosHref!} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-300 bg-white px-5 text-sm font-semibold dark:border-gray-700 dark:bg-gray-900">Watch GS videos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
            {group.subjects.map((subject, index) => (
              <article
                key={`/practice/${subject.slug}`}
                className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  {subject.combined ? "Videos, notes & practice" : subject.notesHref ? "Notes & practice" : subject.videosHref ? "Videos & practice" : "Question bank"}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-gray-950 dark:text-white">
                  {group.key !== "gs" && <span aria-hidden="true" className="mr-2 text-gray-400 dark:text-gray-500">{index + 1}.</span>}{subject.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
                  {subject.description}
                </p>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{subject.questionCount} questions · {subject.topics.length} topics</p>
                <div className="mt-6 flex flex-wrap gap-3">
                {subject.notesHref && <Link href={subject.notesHref} prefetch={false} target={subject.notesHref.endsWith(".pdf") ? "_blank" : undefined} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-300 px-5 text-sm font-semibold dark:border-gray-700">Read notes <ArrowRight className="h-4 w-4" /></Link>}
                {subject.videosHref && !subject.combined && <Link href={subject.videosHref} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-300 px-5 text-sm font-semibold dark:border-gray-700">Watch videos <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                <Link
                  href={`/practice/${subject.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-gray-950 px-5 text-sm font-semibold text-white dark:bg-white dark:text-gray-950"
                >
                  {subject.combined ? "Open topics" : "Practise"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                </div>
              </article>
            ))}
            </div>
          </details>
          ))}
        </div>
      </main>
      <Footer site={site} socials={socials} />
    </div>
  );
}
