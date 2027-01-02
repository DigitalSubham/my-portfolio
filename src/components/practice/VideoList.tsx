"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

export type Video = { id: string; title: string; channel: string; seconds: number; english?: boolean };
export type VideoSection = { key: string; title: string; videos: Video[] };

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
export const totalTime = (videos: Video[]) => {
  const minutes = Math.round(videos.reduce((total, video) => total + video.seconds, 0) / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
};
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const storageKey = (subject: string) => `${subject}-videos-v1`;

export function readWatched(subject: string): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey(subject)) || "[]");
    if (Array.isArray(saved)) return saved.filter((id) => typeof id === "string");
  } catch { /* Start with nothing ticked when storage is unavailable. */ }
  return [];
}
export function writeWatched(subject: string, ids: string[]) {
  try { localStorage.setItem(storageKey(subject), JSON.stringify(ids)); } catch { /* The tick still shows on this visit. */ }
}

export default function VideoList({ subject, sections }: { subject: string; sections: VideoSection[] }) {
  const [watched, setWatched] = useState<string[]>([]);
  useEffect(() => { setWatched(readWatched(subject)); }, [subject]);

  function toggle(id: string) {
    const next = watched.includes(id) ? watched.filter((entry) => entry !== id) : [...watched, id];
    setWatched(next);
    writeWatched(subject, next);
  }

  const videos = sections.flatMap((section) => section.videos);
  const numbers = new Map(videos.map((video, index) => [video.id, index + 1]));
  const done = videos.filter((video) => watched.includes(video.id)).length;
  const left = videos.filter((video) => !watched.includes(video.id));
  const next = left[0];

  return <>
    <section aria-label="Your progress" className="mt-10 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="min-w-0">
          <p className="text-sm text-gray-600 dark:text-gray-400">{done} of {videos.length} watched · Total {totalTime(videos)}{done > 0 && next && ` · ${totalTime(left)} left`}</p>
          <p className="mt-1 text-lg font-semibold">{next ? <>Next: {numbers.get(next.id)}. {next.title}</> : "All videos watched"}</p>
        </div>
        {next && <a href={watchUrl(next.id)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-gray-950 px-5 text-sm font-semibold text-white dark:bg-white dark:text-gray-950">
          {done ? "Continue" : "Start"} on YouTube<ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>}
      </div>
      <progress className="mt-5 h-2 w-full accent-emerald-600" value={done} max={videos.length} aria-label="Videos watched" />
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Tick a video after you watch it. Ticks are saved in this browser only.</p>
    </section>

    <div className="mt-8 space-y-4">
      {sections.map((section, index) => {
        const count = section.videos.filter((video) => watched.includes(video.id)).length;
        return <details key={section.key} id={section.key} open={index === 0} className="group rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
            <h2 className="min-w-0 flex-1 text-lg font-semibold"><span className="mr-2 text-gray-500 dark:text-gray-400">{index + 1}.</span>{section.title}<span className="mt-0.5 block text-sm font-normal text-gray-500 dark:text-gray-400">{totalTime(section.videos)}</span></h2>
            <span className={`shrink-0 text-sm tabular-nums ${count === section.videos.length ? "font-semibold text-emerald-700 dark:text-emerald-400" : "text-gray-500 dark:text-gray-400"}`}>{count}/{section.videos.length}<span className="sr-only"> watched</span></span>
            <ChevronDown className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ol className="border-t border-gray-200 dark:border-gray-800">
            {section.videos.map((video) => {
              const seen = watched.includes(video.id);
              return <li key={video.id} className="flex items-stretch border-b border-gray-100 last:border-b-0 dark:border-gray-800/60">
                <label className="flex w-14 shrink-0 cursor-pointer items-center justify-center">
                  <input type="checkbox" checked={seen} onChange={() => toggle(video.id)} className="h-5 w-5 accent-emerald-600" aria-label={`Watched: ${video.title}`} />
                </label>
                <a href={watchUrl(video.id)} target="_blank" rel="noopener noreferrer" className="group/link flex min-h-16 min-w-0 flex-1 items-center gap-4 py-3 pr-5">
                  <span className="min-w-0 flex-1">
                    <span className={`block font-medium group-hover/link:underline ${seen ? "text-gray-500 dark:text-gray-400" : ""}`}>{numbers.get(video.id)}. {video.title}</span>
                    <span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">{video.channel}{video.english && " · in English"}</span>
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-gray-500 dark:text-gray-400">{clock(video.seconds)}</span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" /><span className="sr-only">Opens YouTube in a new tab</span>
                </a>
              </li>;
            })}
          </ol>
        </details>;
      })}
    </div>
  </>;
}
