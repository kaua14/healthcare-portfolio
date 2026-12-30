import Image from "next/image";
import Glass from "../Glass";
import hero from "../hero.webp";
import styles from "../page.module.css";
import { content, type Locale } from "../content";
import ProjectCarousel from "../ProjectCarousel";
import nipImage from "../projects/nip-response/billing.webp";
import { nipContent } from "../projects/nip-response/content";
import { projectSlugs } from "../projects/nip-response/routes";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  const locale: Locale = requestedLocale === "en" ? "en" : "pt-BR";
  const copy = content[locale];
  const nipProject = nipContent[locale].projectStory;
  const projectImages = ["integration", "workflow", "application", "notices"];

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
      <ProjectCarousel
        locale={locale}
        copy={{
          heading: copy.carouselHeading,
          projects: [
            {
              title: nipProject.cardTitle,
              topic: nipProject.cardTopic,
              href: `/${locale}/${projectSlugs[locale].join("/")}`,
              openLabel: nipProject.openProject,
              image: nipImage.src,
            },
            ...copy.projectPlaceholders.map(([title, topic], index) => ({
              title,
              topic,
              image: `/projects/${projectImages[index]}.webp`,
            })),
          ],
        }}
      />
    </main>
  );
}
