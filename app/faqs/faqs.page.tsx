import PageHeader from "@/components/ui/PageHeader";
import { FaqFetchError, getFaqs } from "@/lib/faqs";
import FaqListClient from "./list/FaqListClient";

export default async function FaQsPage() {
  let faqs;
  try {
    faqs = await getFaqs();
  } catch (error) {
    if (!(error instanceof FaqFetchError)) {
      throw error;
    }

    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <main className="mx-auto max-w-5xl space-y-7 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <PageHeader
            eyebrow="Support"
            title="Frequently Asked Questions"
            description="Browse common healthcare questions and answers."
          />
          <section
            aria-labelledby="faqs-unavailable-title"
            className="rounded-xl border border-very-light-red bg-white p-6 shadow-xs sm:p-8"
            role="alert"
          >
            <h2
              className="text-lg font-semibold text-slate-900"
              id="faqs-unavailable-title"
            >
              FAQs are temporarily unavailable
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {error.status
                ? `The FAQ service returned an error (${error.status}).`
                : "We could not load FAQs from the service."}{" "}
              Please try again shortly.
            </p>
            <a
              className="mt-5 inline-flex rounded-lg border border-slate-200 bg-very-light-green px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-soft-blue"
              href="/faqs"
            >
              Retry
            </a>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl space-y-7 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <PageHeader
          eyebrow="Support"
          title="Frequently Asked Questions"
          description="Browse common healthcare questions and answers."
        />
        <FaqListClient faqs={faqs} />
      </main>
    </div>
  );
}
