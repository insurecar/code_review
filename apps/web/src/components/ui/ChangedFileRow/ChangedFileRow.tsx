import cn from "classnames";
import fileIcon from "@icons/file.svg";
import styles from "./ChangedFileRowStyle.module.scss";

interface ChangedFileRowProps {
  active: boolean;
  onSelect: (fullPath: string) => void;
  directory: string;
  fullPath: string;
  additions: string;
  fileName: string;
  deletions: string;
}

export const ChangedFileRow = ({
  active,
  onSelect,
  directory,
  fullPath,
  fileName,
  additions,
  deletions,
}: ChangedFileRowProps) => {
  return (
    <li>
      <button
        type="button"
        className={cn(styles.row, { [styles.active]: active })}
        aria-current={active || undefined}
        onClick={() => onSelect(fullPath)}
        title={fullPath}
      >
        <span className={styles.directory}>
          <span
            className={styles.icon}
            style={{ maskImage: `url("${fileIcon.src}")` }}
            aria-hidden="true"
          />
          <span className={styles.directoryName}>{directory}</span>
        </span>

        <span className={styles.fileName}>{fileName}</span>

        <span className={styles.changes}>
          <span>+{additions}</span> <span>−{deletions}</span>
        </span>
      </button>
    </li>
  );
};
