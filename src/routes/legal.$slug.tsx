import { createFileRoute, notFound } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { legalPages } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => {
    const page = legalPages[params.slug];
    if (!page) throw notFound();
    return { page };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        ...seoMeta({
          title: "Page not found",
          description: "The requested legal page is not available.",
          path: `/legal/${params.slug}`,
          noindex: true,
        }),
      };
    }
    return {
      ...seoMeta({
        // Legal documents are required for trust and for ad/health review, but
        // they are never search targets — noindex keeps them out of the index.
        title: loaderData.page.title,
        description: loaderData.page.intro,
        path: `/legal/${params.slug}`,
        noindex: true,
      }),
    };
  },
  component: LegalPage,
});

function LegalPage() {
  const { page } = Route.useLoaderData();
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: page.title }]} />
      <h1 className="display-1 text-ink">{page.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
      <div className="mt-12 space-y-10">
        {page.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="display-3 text-ink">{s.heading}</h2>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink/80">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
