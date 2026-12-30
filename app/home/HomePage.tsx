import Image from "next/image";
import Glass from "../global/Glass";
import hero from "./hero.webp";
import styles from "./home.module.css";
import { content, type Locale } from "../global/content";
import ProjectCarousel from "./ProjectCarousel";
import nipImage from "../projects/nip-response/billing.webp";
import { nipContent } from "../projects/nip-response/content";
import { projectSlugs as nipProjectSlugs } from "../projects/nip-response/routes";
import contractImage from "../projects/contract-automation/workflow.webp";
import { contractContent } from "../projects/contract-automation/content";
import { projectSlugs as contractProjectSlugs } from "../projects/contract-automation/routes";
import networkImage from "../projects/network-expansion/network-code-blue.png";
import { networkExpansionContent } from "../projects/network-expansion/content";
import { projectSlugs as networkProjectSlugs } from "../projects/network-expansion/routes";

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = content[locale];
  const nipProject = nipContent[locale].projectStory;
  const contractProject = contractContent[locale];
  const networkProject = networkExpansionContent[locale];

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
          <p className={styles.heroIntro}>{copy.heroIntro}</p>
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
              href: `/${locale}/${nipProjectSlugs[locale].join("/")}`,
              openLabel: nipProject.openProject,
              image: nipImage.src,
            },
            {
              title: contractProject.cardTitle,
              topic: contractProject.cardTopic,
              href: `/${locale}/${contractProjectSlugs[locale].join("/")}`,
              openLabel: contractProject.openProject,
              image: contractImage.src,
            },
            {
              title: networkProject.cardTitle,
              topic: networkProject.cardTopic,
              href: `/${locale}/${networkProjectSlugs[locale].join("/")}`,
              openLabel: networkProject.openProject,
              image: networkImage.src,
            },
          ],
        }}
      />
    </main>
  );
}
