import Image from "next/image";
import hero from "./hero.webp";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <Image src={hero} alt="" fill preload sizes="100vw" className={styles.photo} />
        <div className={styles.content}>
          <small className={styles.badge}>
            <span aria-hidden="true">KB</span>
            Kauã Barreto
          </small>
          <h1>
            <span>Building</span>
            Digital Products<br />
            for Healthcare
          </h1>
        </div>
      </section>
    </main>
  );
}
