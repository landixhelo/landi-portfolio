import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { useLanguage } from "../i18n/LanguageContext";
import { getUi } from "../i18n/ui";
import { SITE } from "../lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();
  const t = getUi(lang);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>{t.footer.blurb}</p>
          <span>{SITE.address}</span>
        </div>
        <div>
          <h3>{t.footer.services}</h3>
          <Link to="/services/web-development">{t.footer.websites}</Link>
          <Link to="/services/ecommerce">{t.footer.ecommerce}</Link>
          <Link to="/services/custom-systems">{t.footer.custom}</Link>
          <Link to="/services/maintenance">{t.footer.maintenance}</Link>
        </div>
        <div>
          <h3>{t.footer.company}</h3>
          <Link to="/projects">{t.footer.work}</Link>
          <a href="/#process">{t.footer.process}</a>
          <a href="/#pricing">{t.footer.pricing}</a>
          <a href="/#faq">{t.footer.faq}</a>
          <Link to="/contact">{t.footer.contact}</Link>
        </div>
        <div>
          <h3>{t.footer.contact}</h3>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a>
          <a
            href={`${SITE.whatsappUrl}?text=${encodeURIComponent(getUi(lang).whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {year} {SITE.name}. {t.footer.rights}
        </p>
        <div>
          <Link to="/privacy">{t.footer.privacy}</Link>
          <Link to="/terms">{t.footer.terms}</Link>
        </div>
      </div>
    </footer>
  );
}
