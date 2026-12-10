import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { getUi } from "../i18n/ui";
import { SITE } from "../lib/site";

type Props = {
  variant?: "mid" | "final";
};

export function CtaBand({ variant = "final" }: Props) {
  const { lang } = useLanguage();
  const t = getUi(lang);
  const title = variant === "mid" ? t.cta.midTitle : t.cta.finalTitle;
  const text = variant === "mid" ? t.cta.midText : t.cta.finalText;

  return (
    <section className="contact-section cta-band-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">{t.cta.eyebrow}</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <a
            href={`${SITE.whatsappUrl}?text=${encodeURIComponent(t.whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.cta.whatsapp}
          </a>
        </div>
        <div className="cta-band-actions">
          <Link className="btn btn-primary btn-large" to="/contact">
            {t.cta.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
