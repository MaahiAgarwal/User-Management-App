"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { Faq } from "@/lib/faqs";

interface FaqListClientProps {
  faqs: Faq[];
}

export default function FaqListClient({ faqs }: FaqListClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [askError, setAskError] = useState("");

  const categories = useMemo(
    () =>
      ["All", ...Array.from(new Set(faqs.map((faq) => faq.category))).sort()],
    [faqs]
  );

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory = category === "All" || faq.category === category;
      const matchesQuery =
        !normalizedQuery ||
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, faqs, searchQuery]);

  function toggleFaq(id: string) {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  async function handleAskQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAnswer("");
    setAskError("");

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      setAskError("Please enter a healthcare question.");
      return;
    }

    setIsAsking(true);
    try {
      const response = await fetch("/api/faqs/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmedQuestion }),
      });
      const data = (await response.json()) as {
        answer?: string;
        error?: string;
      };

      if (!response.ok) {
        setAskError(data.error || "Unable to answer your question. Please try again.");
        return;
      }
      if (!data.answer) {
        setAskError("The answer service returned an empty response.");
        return;
      }
      setAnswer(data.answer);
    } catch {
      setAskError("A network error occurred. Please check your connection and try again.");
    } finally {
      setIsAsking(false);
    }
  }

  return (
    <section aria-label="Frequently asked questions" className="space-y-6">
      <form
        onSubmit={handleAskQuestion}
        className="rounded-2xl border border-slate-200 bg-soft-blue p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-col gap-1">
          <span className="inline-flex w-fit rounded-full bg-very-light-green px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-900">
            Ask the assistant
          </span>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Ask a Question
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Type a healthcare question to receive a general answer.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="ask-question" className="sr-only">
            Healthcare question
          </label>
          <textarea
            id="ask-question"
            rows={2}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="e.g., What are the symptoms of dehydration?"
            className="block min-h-20 flex-1 resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            disabled={isAsking}
            className="inline-flex h-fit items-center justify-center rounded-xl bg-very-light-red px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isAsking ? "Getting answer..." : "Ask Question"}
          </button>
        </div>
        {askError && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-very-light-red bg-very-light-red px-3.5 py-2.5 text-sm text-accent-ink"
          >
            {askError}
          </p>
        )}
        {answer && (
          <div
            aria-live="polite"
            className="mt-5 rounded-xl border border-slate-200 bg-soft-blue p-4 sm:p-5"
          >
            <h3 className="text-sm font-semibold text-indigo-900">Answer</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
              {answer}
            </p>
          </div>
        )}
      </form>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <label className="sr-only" htmlFor="faq-search">
          Search FAQs
        </label>
        <input
          id="faq-search"
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search questions or answers..."
          className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:max-w-md"
        />
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter FAQs by category">
          <span className="mr-1 text-xs font-medium text-slate-500">Category:</span>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                category === item
                  ? "bg-very-light-red text-slate-900 shadow-2xs"
                  : "border border-slate-200 bg-very-light-green text-slate-900 hover:bg-very-light-green/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filteredFaqs.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-xs">
          No FAQs match the current search or category.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => {
            const safeKey = `${faq.id}-${index}`;
            const isOpen = openIds.has(safeKey);
            return (
              <article
                key={safeKey}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(safeKey)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-soft-blue"
                >
                  <span>
                    <span className="block text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <span className="mt-2 inline-flex rounded-full bg-very-light-green px-2.5 py-1 text-xs font-medium text-slate-900 ring-1 ring-inset ring-slate-200">
                      {faq.category}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-soft-blue text-sm font-semibold text-slate-700"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200 bg-soft-blue px-5 py-5">
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
