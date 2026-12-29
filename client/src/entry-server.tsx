import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { LanguageProvider } from "./i18n/LanguageContext";
import { SERVICES } from "./lib/site";

/** Every public URL. Each one becomes its own HTML file at build time. */
export const routes = [
  "/",
  "/services",
  ...SERVICES.map((service) => `/services/${service.slug}`),
  "/projects",
  "/contact",
  "/privacy",
  "/terms",
];

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <HelmetProvider>
        <LanguageProvider>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </LanguageProvider>
      </HelmetProvider>
    </StrictMode>
  );
}
