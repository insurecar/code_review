import styles from "./page.module.scss";
import { NavigationItem } from "@/components/ui";
import { ChangedFileRowDemo } from "./ChangedFileRowDemo";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Git Review</h1>
      <p className={styles.description}>
        AI code review for your GitHub pull requests.
      </p>
      <div className={styles.navigationDemo}>
        <NavigationItem type="repo" active />
        <NavigationItem type="review" active={false} />
      </div>
      <ChangedFileRowDemo />
    </main>
  );
}
