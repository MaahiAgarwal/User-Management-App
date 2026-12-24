export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
}

type RawFaq = Record<string, unknown>;

export class FaqFetchError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "FaqFetchError";
  }
}

function textField(record: RawFaq, fields: string[]): string {
  for (const field of fields) {
    const value = record[field];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

function normalizeFaq(raw: RawFaq, index: number): Faq | null {
  const question = textField(raw, ["question", "title", "prompt"]);
  const answer = textField(raw, ["answer", "response", "content"]);

  if (!question || !answer) {
    return null;
  }

  const id =
    textField(raw, ["id", "_id", "faqId", "faq_id"]) ||
    `faq-${index + 1}`;
  const category =
    textField(raw, ["category", "categoryName", "topic", "type"]) ||
    "General";

  return { id, question, answer, category };
}

export function normalizeFaqResponse(payload: unknown): Faq[] {
  let records: unknown = payload;

  if (payload && typeof payload === "object" && !Array.isArray(payload)) {
    const wrapped = payload as Record<string, unknown>;
    records =
      wrapped.items ??
      wrapped.faqs ??
      wrapped.results ??
      wrapped.data ??
      wrapped.records ??
      wrapped.entries ??
      payload;
  }

  if (!Array.isArray(records)) {
    return [];
  }

  const normalized = records
    .filter(
      (item): item is RawFaq =>
        Boolean(item) && typeof item === "object" && !Array.isArray(item)
    )
    .map(normalizeFaq)
    .filter((faq): faq is Faq => faq !== null);

  const seenQuestions = new Set<string>();

  return normalized.filter((faq) => {
    const normalizedQuestion = faq.question.trim().toLowerCase();
    if (seenQuestions.has(normalizedQuestion)) {
      return false;
    }
    seenQuestions.add(normalizedQuestion);
    return true;
  });
}

export function getFaqApiUrl(): string {
  const configured = process.env.FAQ_API_URL?.trim();
  const baseUrl = (configured || "https://healthcare-faq-assistant.onrender.com")
    .replace(/\/+$/, "");
  return /\/faq$/i.test(baseUrl) ? baseUrl : `${baseUrl}/faq`;
}

export function getFaqAskApiUrl(): string {
  const faqUrl = getFaqApiUrl();
  return `${faqUrl.replace(/\/faq$/i, "")}/faq/ask`;
}

export async function getFaqs(): Promise<Faq[]> {
  const url = getFaqApiUrl();

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown network error";
    throw new FaqFetchError(`Unable to reach the FAQ service: ${detail}`);
  }

  if (!response.ok) {
    throw new FaqFetchError(
      `FAQ service returned ${response.status} ${response.statusText || "error"}.`,
      response.status
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new FaqFetchError("FAQ service returned invalid JSON.");
  }

  const faqs = normalizeFaqResponse(payload);
  if (!faqs.length) {
    return [];
  }
  return faqs;
}
