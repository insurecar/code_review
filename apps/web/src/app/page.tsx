import styles from "./page.module.scss";
import { Button } from "./components/UI";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Git Review</h1>
      <p className={styles.description}>
        AI code review for your GitHub pull requests.
      </p>
      <Button size="large" text="Small button" />
    </main>
  );
}
