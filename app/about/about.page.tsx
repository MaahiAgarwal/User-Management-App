import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

const capabilities = [
  {
    title: "User directory",
    description:
      "Search accounts, filter by role or status, and move through paginated results.",
  },
  {
    title: "Account lifecycle",
    description:
      "Create, update, inspect, and remove user records with confirmation before changes.",
  },
  {
    title: "Role and status visibility",
    description:
      "Use consistent badges and summaries to see account access at a glance.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="About"
          title="A focused workspace for user accounts"
          description="The application brings account records, access roles, and status changes into one consistent interface."
          actions={
            <Link
              href="/users"
              className="inline-flex items-center justify-center rounded-lg bg-very-light-red px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition hover:bg-very-light-green focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Browse Users
            </Link>
          }
        />

        <section
          aria-label="Application architecture"
          className="grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
              Domain
            </p>
            <h2 className="mt-2 text-base font-semibold text-slate-900">
              Typed user records
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The shared user model defines account identity, role, and status.
              The domain layer provides the CRUD operations used by pages and API
              handlers.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
              App Router
            </p>
            <h2 className="mt-2 text-base font-semibold text-slate-900">
              Clear route boundaries
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Thin route entry files delegate to dot-named page and API
              implementations, while loading, error, and not-found files stay
              at their segment roots.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
              Interface
            </p>
            <h2 className="mt-2 text-base font-semibold text-slate-900">
              Reusable UI patterns
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Shared headers, badges, and confirmation dialogs keep key user
              tasks familiar across the directory and profile pages.
            </p>
          </article>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-semibold text-slate-900">
            What you can do
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability.title}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {capability.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
