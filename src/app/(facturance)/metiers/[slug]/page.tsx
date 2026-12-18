import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, Expand } from "lucide-react";
import { plans } from "@/components/public-site/pricing-data";
import { Button } from "@/components/ui/button";
import { getBlogPostBySlug } from "@/lib/blog";
import { industries, industryPath } from "@/lib/industries";
import { buildBreadcrumbs, buildPageMetadata } from "@/lib/seo";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getIndustry({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug) ?? notFound();
  return { industry, guide: getBlogPostBySlug(industry.article) };
}

export async function generateMetadata(props: Props) {
  const { industry, guide } = await getIndustry(props);
  return buildPageMetadata({
    title: industry.title,
    description: industry.description,
    path: industryPath(industry.slug),
    image: guide?.image,
    imageAlt: guide?.imageAlt,
  });
}

const heading = "text-2xl font-bold tracking-tight text-[#0b294d] sm:text-3xl";
const link = "inline-flex items-center gap-2 font-semibold text-primary hover:underline";

export default async function IndustryPage(props: Props) {
  const { industry, guide } = await getIndustry(props);
  const sales = industry.hub === "gestion-commerciale";
  const hub = {
    name: sales ? "Gestion commerciale" : "Facturation",
    href: "/logiciel-" + industry.hub + "-tunisie",
  };
  const breadcrumbs = buildBreadcrumbs([{ name: "Accueil", href: "/" }, hub], industry.label);
  const screenshot = sales ? "/facturance-plus-hero.webp" : "/img-main-page.png";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <header className="border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100/60">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <Link href={hub.href} className="text-xs font-bold uppercase tracking-[0.18em] text-primary hover:underline">
              {hub.name}
            </Link>
            <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl xl:text-5xl">
              {industry.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{industry.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button asChild className="h-11 px-5">
                <a href={CLIENT_SIGNUP_URL}>Essai gratuit de 3 jours sur PC <ArrowRight aria-hidden="true" /></a>
              </Button>
              <a href="#tarifs" className={link}>Voir les tarifs</a>
            </div>
          </div>
          {guide?.image && (
            <Image src={guide.image} alt={guide.imageAlt ?? guide.title} width={1200} height={675}
              sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, 95vw"
              className="h-auto w-full rounded-2xl shadow-xl shadow-blue-950/10" />
          )}
        </div>
      </header>
      <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 sm:px-8">
        <section className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Exemple · {industry.label}</p>
            <h2 className={heading}>{industry.example}</h2>
            <p className="my-4 leading-7 text-muted-foreground">{industry.explanation}</p>
            {guide && <Link className={link} href={"/blog/" + guide.slug}>Lire le cas pratique <ArrowRight className="size-4" aria-hidden="true" /></Link>}
          </div>
          <dl className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
            {industry.figures.map(([label, value]) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-blue-50 px-5 py-4 last:border-0 last:bg-[#0b3765] last:text-white sm:px-7">
                <dt>{label}</dt>
                <dd className="text-xl font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-last">
            <h2 className={heading}>{industry.workflow}</h2>
            <ol className="my-6 space-y-5">
              {industry.steps.map(([title, detail], index) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-100 font-bold text-primary">{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 leading-7 text-muted-foreground">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href={"/centre-aide/" + industry.help} className={link}>{industry.action} →</Link>
          </div>
          <a href={screenshot} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-blue-100 bg-white p-3 shadow-lg shadow-blue-950/5">
            <Image src={screenshot} width={sales ? 1672 : 1350} height={sales ? 941 : 875}
              alt={sales ? "Facturance Plus sur Windows avec les menus de stock et de paiements" : "Écran principal de Facturance Plus avec les documents, les clients et les articles"}
              sizes="(min-width: 1024px) 45vw, 95vw" className="h-auto w-full rounded-xl" />
            <span className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-primary">
              <Expand className="size-4" aria-hidden="true" /> Agrandir l’écran <span className="sr-only">dans un nouvel onglet</span>
            </span>
          </a>
        </section>
        <section id="tarifs" className="scroll-mt-28">
          <h2 className={heading}>Tarifs par entreprise</h2>
          <div className="my-6 grid gap-4 md:grid-cols-3">
            {plans.map(({ name, icon: Icon, monthlyPrice, annualTotal, description }) => (
              <div key={name} className="flex flex-col rounded-2xl border border-blue-100 bg-white p-6">
                <Icon className="mb-4 size-6 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-2 mb-5 leading-6 text-muted-foreground">{description}</p>
                <p className="mt-auto"><strong className="text-2xl">{monthlyPrice}</strong> par mois</p>
                <p className="mt-1 text-sm text-muted-foreground">ou {annualTotal} par an</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Button asChild className="h-11 px-5"><a href={CLIENT_SIGNUP_URL}>Essayer sur PC <ArrowRight aria-hidden="true" /></a></Button>
            <Link className={link} href="/pricing">Comparer les offres et remises</Link>
          </div>
        </section>
        <section>
          <h2 className={heading}>Questions fréquentes</h2>
          <div className="my-6 divide-y divide-blue-100 rounded-2xl border border-blue-100 bg-white px-5 sm:px-7">
            {industry.questions.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold">
                  {question}<ChevronDown className="size-5 shrink-0 text-primary group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-3xl pb-5 leading-7 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
          <Link href="/contact" className={link}>Parler de mon activité avec l’équipe →</Link>
        </section>
      </div>
    </>
  );
}
