import type { ReactNode } from "react";
import base from "../../history/notes/reader.module.css";
import code from "../../oops/notes/reader.module.css";
import styles from "./reader.module.css";

export default function TopicNotesLayout({ children }: { children: ReactNode }) {
  return <div className={`${base.reader} ${code.oop} ${styles.topic}`}>{children}</div>;
}
