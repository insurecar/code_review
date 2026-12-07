import styles from "./page.module.scss";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Git Review</h1>
      <p className={styles.description}>
        AI code review for your GitHub pull requests.
      </p>
    </main>
  );
}
