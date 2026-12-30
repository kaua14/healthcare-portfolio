import type { ReactNode } from "react";
import Glass from "./Glass";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "./content";

function ProfileLinks({ locale }: { locale: Locale }) {
  const label = locale === "pt-BR" ? "GitHub e LinkedIn" : "GitHub and LinkedIn";

  return (
    <Glass as="nav" label={label}>
      <a href="https://github.com/kaua14/healthcare-portfolio">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.7-1.46-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.74 1 .74 2.04v3.02c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
        </svg>
        GitHub
      </a>
      <a href="https://www.linkedin.com/in/kaua-borge-barreto">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2Zm2.5 3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 1 0 0-3.2ZM5 10v9h3v-9Zm5 0v9h3v-5c0-2.5 3-2.6 3 0v5h3v-5.6c0-4.3-4.4-4.4-6-2.3V10Z" />
        </svg>
        LinkedIn
      </a>
    </Glass>
  );
}

export default function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <>
      <header className="site-header">
        <div className="site-tools">
          <ProfileLinks locale={locale} />
          <LanguageSwitcher locale={locale} />
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <span>Kauã Barreto</span>
        <div className="site-tools">
          <ProfileLinks locale={locale} />
          <LanguageSwitcher locale={locale} />
        </div>
      </footer>
    </>
  );
}
