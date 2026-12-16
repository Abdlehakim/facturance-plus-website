import type { Metadata } from "next";
import { CategoryPage } from "@/components/public-site/category-page";
import { productFeatureCategories } from "@/lib/product-features";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Fonctionnalités du logiciel de facturation",
  description:
    "Documents commerciaux, achats, dépenses, partenaires, stock, paiements, trésorerie, rapports et synchronisation : découvrez les fonctionnalités de Facturance Plus.",
  path: "/features",
});

const groups = productFeatureCategories.filter((category) => category.id !== "overview");

export default function FeaturesPage() {
  return (
    <CategoryPage
      label="Fonctionnalités"
      title="Tout le cycle commercial réuni dans un seul outil"
      intro="Du premier devis au règlement, explorez les outils de Facturance Plus pour gérer votre entreprise."
      note="Les fonctionnalités disponibles dépendent de votre environnement et de votre configuration."
      groups={groups.map(group => ({
        ...group,
        cards: (
          <div className={"my-6 grid gap-4 sm:grid-cols-2 " + (group.features.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {group.features.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-xl border border-blue-100 bg-white p-4 shadow-[0_5px_20px_#0b294d08] xl:p-5">
                <div className="flex items-center gap-3">
                  <span className={"grid size-9 shrink-0 place-items-center rounded-lg " + group.accentClassName}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-bold leading-snug text-[#0b294d]">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        ),
      }))}
    />
  );
}
