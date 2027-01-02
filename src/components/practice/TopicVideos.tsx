"use client";

import { useEffect, useState } from "react";
import { clock, readWatched, totalTime, watchUrl, writeWatched, type Video } from "./VideoList";
import styles from "./topicVideos.module.css";

export default function TopicVideos({ subject, videos }: { subject: string; videos: Video[] }) {
  const [watched, setWatched] = useState<string[]>([]);
  useEffect(() => { setWatched(readWatched(subject)); }, [subject]);
  function toggle(id: string) {
    // Read again first: another topic on this page may have saved a tick.
    const saved = readWatched(subject);
    const next = watched.includes(id) ? saved.filter((entry) => entry !== id) : [...new Set([...saved, id])];
    setWatched(next);
    writeWatched(subject, next);
  }
  if (!videos.length) return null;
  const done = videos.filter((video) => watched.includes(video.id)).length;
  return <details className={styles.videos}>
    <summary>Videos <span>{done} of {videos.length} watched · {totalTime(videos)}</span></summary>
    <ol>{videos.map((video) => <li key={video.id}>
      <label><input type="checkbox" checked={watched.includes(video.id)} onChange={() => toggle(video.id)} aria-label={`Watched: ${video.title}`} /></label>
      <a href={watchUrl(video.id)} target="_blank" rel="noopener noreferrer">{video.title}<small>{video.channel} · {clock(video.seconds)}{video.english && " · in English"}<span className="sr-only"> (opens YouTube in a new tab)</span></small></a>
    </li>)}</ol>
  </details>;
}
