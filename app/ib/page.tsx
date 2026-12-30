import Link from "next/link";
import styles from "./page.module.css";

export const metadata = { title: "rêverie · IB Diploma" };

export default function Page() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo}>r&ecirc;verie</span>
        <span className={styles.nav}>IB Diploma</span>
      </header>

      <div className={styles.content}>
        <p className={styles.crumb}>R&Ecirc;VERIE / IB DIPLOMA</p>
        <h1 className={styles.title}>IB Diploma</h1>
        <p className={styles.subtitle}>Choose a subject to start practising.</p>

        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Subjects</h2>
          <div className={styles.list}>
            <Link href="/ib/chemistry" className={styles.row}>
              <span className={styles.name}>Chemistry</span>
              <span className={styles.tag}>SL &amp; HL →</span>
            </Link>
            <div className={`${styles.row} ${styles.soon}`}>
              <span className={styles.name}>Biology</span>
              <span className={styles.tag}>COMING SOON</span>
            </div>
          </div>
        </section>

        <p className={styles.note}>rêverie is independent and not endorsed by the IB.</p>
      </div>
    </main>
  );
}