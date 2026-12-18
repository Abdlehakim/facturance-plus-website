import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck } from "lucide-react";
import { PublicPageHeader } from "@/components/public-site/public-pages";
import { helpGuides } from "@/lib/help-guides";
import { buildBreadcrumbs, buildPageMetadata } from "@/lib/seo";
import { CLIENT_DOWNLOADS_URL } from "@/lib/urls";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return helpGuides.map(({ slug }) => ({ slug }));
}

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return helpGuides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { title, description, slug } = await getGuide(props);
  return buildPageMetadata({ title, description, path: "/centre-aide/" + slug });
}

export default async function GuidePage(props: Props) {
  const guide = await getGuide(props);
  const next = helpGuides.find((item) => item.slug === guide.related);
  const breadcrumbs = buildBreadcrumbs([
    { name: "Accueil", href: "/" },
    { name: "Centre d’aide", href: "/centre-aide" },
  ], guide.title);
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <Link href="/centre-aide" className="mb-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> Centre d’aide
      </Link>
      <PublicPageHeader eyebrow={guide.category} title={guide.title} description={guide.description} />
      {guide.slug === "installer-facturance-windows" && (
        <a className="mt-4 inline-block font-semibold text-primary underline" href={CLIENT_DOWNLOADS_URL}>Ouvrir mes téléchargements</a>
      )}
      <ol className="my-8 list-decimal space-y-5 rounded-2xl border border-blue-100 bg-white py-7 pr-6 pl-12 leading-7 marker:font-bold marker:text-primary">
        {guide.steps.map((step) => <li key={step} className="pl-2">{step}</li>)}
      </ol>
      <aside className="flex gap-3 rounded-xl bg-blue-100/60 p-5 leading-7">
        <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
        <p>{guide.check}</p>
      </aside>
      <nav aria-label="Pour aller plus loin" className="mt-8 grid gap-4 font-semibold text-primary [&_a:hover]:underline">
        {next && <Link href={"/centre-aide/" + next.slug}>{next.title} →</Link>}
        <Link href="/support">Contacter l’assistance</Link>
      </nav>
    </article>
  );
}
