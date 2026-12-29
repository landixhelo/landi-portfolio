import { SITE } from "./site";

export type Quote = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

export async function sendQuote(quote: Quote): Promise<void> {
  const { projectType, ...rest } = quote;
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...rest, service: projectType || "Other" }),
  });
  const json = (await res.json()) as { ok?: boolean };
  if (!res.ok || !json.ok) throw new Error("Send failed");
}

/** If email fails, the visitor can still send the same message on WhatsApp. */
export function quoteWhatsAppUrl(quote: Quote): string {
  const text = [
    `Hello DevByLand, I'm ${quote.name}.`,
    `Project: ${quote.projectType} (${quote.budget})`,
    quote.message,
  ].join("\n");
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
