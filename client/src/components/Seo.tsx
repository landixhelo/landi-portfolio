import { Helmet } from "react-helmet-async";
import { useLanguage } from "../i18n/LanguageContext";
import { SITE } from "../lib/site";

type Props = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article" | "profile";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function Seo({
  title,
  description = SITE.defaultDescription,
  path = "/",
  image = SITE.ogImage,
  noindex = false,
  type = "website",
  jsonLd,
}: Props) {
  const { lang } = useLanguage();
  const fullTitle = title
    ? title.includes(SITE.name)
      ? title
      : `${title} | ${SITE.name}`
    : SITE.defaultTitle;
  const url = `${SITE.url}${path === "/" ? "/" : path}`;
  const absImage = image.startsWith("http") ? image : `${SITE.url}${image}`;
  const locale = lang === "sq" ? "sq_AL" : "en_US";
  const altLocale = lang === "sq" ? "en_US" : "sq_AL";

  const graphs = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];

  return (
    <Helmet>
      <html lang={lang} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      <meta name="googlebot" content="index, follow" />
      <meta
        name="google-site-verification"
        content="nqRULRxd_N5WUXjujWHsgoYpuU8ZwRoXHWoGYWuWxIA"
      />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={url} />
      <link rel="alternate" hrefLang="sq" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={altLocale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absImage} />

      <meta name="author" content={SITE.name} />
      <meta name="geo.region" content="AL-11" />
      <meta name="geo.placename" content="Tirana" />
      <meta name="geo.position" content={`${SITE.geo.lat};${SITE.geo.lng}`} />
      <meta name="ICBM" content={`${SITE.geo.lat}, ${SITE.geo.lng}`} />
      <meta name="theme-color" content="#FF7A1F" />

      {graphs.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
}
