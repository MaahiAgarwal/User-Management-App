import PageHeader from "@/components/ui/PageHeader";
import { getFaqs } from "@/lib/faqs";
import FaqListClient from "./list/FaqListClient";

export default async function FaQsPage() {
  const faqs = await getFaqs();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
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
