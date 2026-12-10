import { useLanguage, type Lang } from "../i18n/LanguageContext";

export function LangSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {(["en", "sq"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          className={lang === code ? "active" : ""}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
