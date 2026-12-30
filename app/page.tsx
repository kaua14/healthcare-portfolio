import Image from "next/image";
import hero from "./hero.webp";
import styles from "./page.module.css";

const projects = [
  { title: "Billing Fraud Detection", topic: "Machine learning" },
  { title: "System Integration", topic: "Python & n8n" },
  { title: "Workflow Automation", topic: "Power Automate" },
  { title: "Full-Stack Application", topic: "Next.js & .NET" },
  { title: "Procurement Notices", topic: "Python" },
];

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

      <section className={styles.projects} aria-labelledby="projects-title">
        <div className={styles.panel}>
          <header className={styles.header}>
            <h2 id="projects-title">Selected Projects</h2>
            <div className={styles.index} aria-hidden="true">
              {projects.map(({ title }, index) => (
                <span key={title}>0{index + 1}</span>
              ))}
            </div>
          </header>
          <ol className={styles.list}>
            {projects.map(({ title, topic }, index) => (
              <li key={title}>
                <span className={styles.thumbnail} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <small>0{index + 1} · {topic}</small>
                </div>
                <span className={styles.chevron} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
