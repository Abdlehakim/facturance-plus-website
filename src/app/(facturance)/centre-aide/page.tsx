import Link from "next/link";
import { ArrowRight, Headphones, MonitorDown } from "lucide-react";
import { PageBreadcrumbs } from "@/components/public-site/page-breadcrumbs";
import { PublicPageContainer, PublicPageHeader } from "@/components/public-site/public-pages";
import { offlinePath } from "@/lib/help-guides";
import { buildPageMetadata } from "@/lib/seo";
import { GuideSearch } from "./guide-search";

export const metadata = buildPageMetadata({
  title: "Centre d’aide – Guides Windows",
  description: "Installez Facturance Plus, créez vos documents, importez vos fichiers Excel et vérifiez la synchronisation entre Windows et le web.",
  path: "/centre-aide",
});

export default function HelpPage() {
  return (
    <PublicPageContainer>
      <PageBreadcrumbs name="Centre d’aide" />
      <PublicPageHeader eyebrow="Centre d’aide" title="Que souhaitez-vous faire ?"
        description="Retrouvez les étapes et les raccourcis de l’application Windows." />
      <GuideSearch />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href={offlinePath} className="flex items-center gap-3 rounded-xl bg-blue-100/60 p-5 font-semibold text-primary hover:underline">
          <MonitorDown aria-hidden="true" /> Découvrir la facturation hors ligne
        </Link>
        <Link href="/support" className="flex items-center gap-3 rounded-xl bg-primary p-5 font-semibold text-white hover:underline">
          <Headphones aria-hidden="true" /> Accéder à l’assistance <ArrowRight className="ml-auto" aria-hidden="true" />
        </Link>
      </div>
    </PublicPageContainer>
  );
}
