import Image from "next/image";
import Glass from "../Glass";
import hero from "../hero.webp";
import styles from "../page.module.css";
import { content, type Locale } from "../content";

const images = ["billing", "integration", "workflow", "application", "notices"];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale: Locale = requestedLocale === "en" ? "en" : "pt-BR";
  const copy = content[locale];

  return (
    <main>
      <section className={styles.hero}>
        <Image src={hero} alt="" fill preload sizes="100vw" className={styles.photo} />
        <div className={styles.content}>
          <Glass as="small" className={styles.badge}>
            <span aria-hidden="true">KB</span>
            Kauã Barreto
          </Glass>
          <h1>
            <span>{copy.tagline[0]}</span>
            {copy.tagline[1]}<br />
            {copy.tagline[2]}
          </h1>
        </div>
        <a href="#projects" className={styles.scrollLink} aria-label={copy.viewProjects}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v16m-7-7 7 7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </a>
      </section>
      <section id="projects" className={styles.projects} aria-labelledby="projects-title">
        <div className={styles.panel}>
          <header className={styles.header}>
            <h2 id="projects-title">{copy.projects}</h2>
            <div className={styles.index} aria-hidden="true">
              {copy.names.map(([title], index) => <span key={title}>0{index + 1}</span>)}
            </div>
          </header>
          <ol className={styles.list}>
            {copy.names.map(([title, topic], index) => (
              <Glass as="li" key={title}>
                <span
                  className={styles.thumbnail}
                  style={{ backgroundImage: `url(/projects/${images[index]}.webp)` }}
                  aria-hidden="true"
                />
                <div>
                  <h3>{title}</h3>
                  <small>0{index + 1} · {topic}</small>
                </div>
                <span className={styles.chevron} aria-hidden="true" />
              </Glass>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
