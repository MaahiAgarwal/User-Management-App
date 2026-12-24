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
    <section aria-label="Frequently asked questions" className="space-y-4">
      <form
        onSubmit={handleAskQuestion}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <h2 className="text-base font-semibold text-slate-900">Ask a Question</h2>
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
            className="block min-h-20 flex-1 resize-y rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            disabled={isAsking}
            className="inline-flex h-fit items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isAsking ? "Getting answer..." : "Ask Question"}
          </button>
        </div>
        {askError && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {askError}
          </p>
        )}
        {answer && (
          <div
            aria-live="polite"
            className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50/50 p-4"
          >
            <h3 className="text-sm font-semibold text-indigo-900">Answer</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
              {answer}
            </p>
          </div>
        )}
      </form>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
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
                  ? "bg-indigo-600 text-white shadow-2xs"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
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
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(safeKey)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50/80"
                >
                  <span>
                    <span className="block text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <span className="mt-1 inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-600/20">
                      {faq.category}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-sm font-semibold text-slate-500"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4">
                    <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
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
