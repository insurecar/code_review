"use client";

import { useState } from "react";
import { ChangedFileRow } from "@/components/ui";
import styles from "./page.module.scss";

const demoFiles = [
  {
    directory: "src/reviews/",
    fileName: "create-review.ts",
    fullPath: "src/reviews/create-review.ts",
    additions: "54",
    deletions: "8",
  },
  {
    directory: "src/worker/",
    fileName: "review.worker.ts",
    fullPath: "src/worker/review.worker.ts",
    additions: "0",
    deletions: "0",
  },
];

export function ChangedFileRowDemo() {
  const [selectedPath, setSelectedPath] = useState(demoFiles[0].fullPath);

  return (
    <div className={styles.changedFilesDemo}>
      <ul className={styles.changedFilesList} aria-label="Changed files">
        {demoFiles.map((file) => (
          <ChangedFileRow
            key={file.fullPath}
            {...file}
            active={file.fullPath === selectedPath}
            onSelect={setSelectedPath}
          />
        ))}
      </ul>

      <section className={styles.diffPreview} aria-label="Code diff">
        <h2 className={styles.diffPath} aria-live="polite">
          {selectedPath}
        </h2>
      </section>
    </div>
  );
}
