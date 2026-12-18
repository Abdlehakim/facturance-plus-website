import type { Metadata } from "next";

import { SupportPage } from "@/components/public-site/public-pages";
import { PageBreadcrumbs } from "@/components/public-site/page-breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aide à la connexion et à l’installation Windows",
  description:
    "Résolvez un problème de connexion, de compte expiré ou de synchronisation. Retrouvez les étapes d’installation de Facturance Plus sur Windows et l’aide à l’impression PDF.",
  path: "/support",
});

export default function Page() {
  return (
    <>
      <PageBreadcrumbs name="Assistance technique" />
      <SupportPage />
    </>
  );
}
