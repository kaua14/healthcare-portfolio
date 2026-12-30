"use client";

import { useRef } from "react";
import type { Locale } from "../global/content";
import styles from "./home.module.css";

type ProjectCard = {
  title: string;
  topic: string;
  href?: string;
  openLabel?: string;
  image: string;
};

type CarouselCopy = {
  heading: string;
  projects: ProjectCard[];
};

export default function ProjectCarousel({
  locale,
  copy,
}: {
  locale: Locale;
  copy: CarouselCopy;
}) {
  const carousel = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const element = carousel.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("[data-project-card]");
    element.scrollBy({
      left: direction * ((card?.offsetWidth ?? element.clientWidth) + 20),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section id="projects" className={styles.moreProjects} aria-labelledby="more-projects-title">
      <div className={styles.moreProjectsInner}>
        <div className={styles.carouselHeading}>
          <h2 id="more-projects-title">{copy.heading}</h2>
          <div className={styles.carouselControls}>
            <button type="button" onClick={() => move(-1)} aria-label={locale === "en" ? "Previous project" : "Projeto anterior"}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5m7 7-7-7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label={locale === "en" ? "Next project" : "Próximo projeto"}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
        <div
          className={styles.carousel}
          ref={carousel}
          tabIndex={0}
          role="region"
          aria-label={copy.heading}
          aria-roledescription={locale === "en" ? "carousel" : "carrossel"}
        >
          {copy.projects.map((project, index) => {
            const details = (
              <>
                <small>{project.topic}</small>
                <h3>{project.title}</h3>
                <span>
                  {project.openLabel ?? (locale === "en" ? "Project details coming soon" : "Detalhes do projeto em breve")}
                  {project.href && (
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </>
            );

            return (
              <article
                className={styles.carouselCard}
                data-project-card
                key={project.title}
                aria-label={`${index + 1} / ${copy.projects.length} Â· ${project.title}`}
              >
                <span
                  className={styles.carouselImage}
                  style={{ backgroundImage: `url(${project.image})` }}
                  aria-hidden="true"
                />
                <div className={styles.carouselCopy}>
                  {project.href ? (
                    <a href={project.href} aria-label={project.openLabel}>{details}</a>
                  ) : (
                    <div>{details}</div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
