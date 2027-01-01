import type { Metadata } from "next";

import { HomepageBlog } from "@/components/public-site/homepage-blog";
import { getStructuredPricingOffers } from "@/components/public-site/pricing-offers";
import { FacturancePlusPage } from "@/components/public-site/public-pages";
import { HomepageNavigation } from "@/components/public-site/homepage-navigation";
import { HomepageReviews, loadHomepageReviews } from "@/components/public-site/homepage-reviews";
import { productOverviewFeatures } from "@/lib/product-features";
import { publicSiteConfig } from "@/lib/public-site-config";
import { absoluteUrl, buildPageMetadata, SOCIAL_IMAGE } from "@/lib/seo";

/*
 * Brand-and-product intent. The geo query "logiciel de facturation en
 * Tunisie" belongs to /logiciel-facturation-tunisie, so the two titles no
 * longer compete for it.
 */
export const metadata: Metadata = buildPageMetadata({
  title: "Facturance Plus | Logiciel de facturation sur Windows et en ligne",
  brandedTitle: true,
  description:
    "TPE et PME en Tunisie, créez vos devis et factures, suivez vos paiements et gérez vos stocks avec Facturance Plus. Essayez gratuitement pendant 3 jours.",
  path: "/",
});

/**
 * Ported from the customer application's SeoManager, which injected this graph
 * into the document head on the homepage only. Here it is rendered with the
 * page, and the ids resolve against facturance.com rather than the client
 * application's old host. The fields that were conditional on a configured
 * contact stay conditional, and the offers are read from the pricing cards
 * instead of being restated - nothing here is asserted that the site does not
 * already publish.
 */
function HomepageStructuredData() {
  const homeUrl = `${publicSiteConfig.siteUrl}/`;
  const organizationId = `${homeUrl}#organization`;
  const softwareApplicationId = `${homeUrl}#software-application`;
  const websiteId = `${homeUrl}#website`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Same @id as the node declared inline on
        // /logiciel-facturation-tunisie: one site, hosted on its own root.
        // No potentialAction/SearchAction - the site publishes no search
        // endpoint, so claiming one would be unsupported.
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: publicSiteConfig.brandName,
        inLanguage: "fr",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: publicSiteConfig.publisherName,
        url: homeUrl,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/facturance-plus-logo.png"),
          width: 1919,
          height: 348,
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: publicSiteConfig.country,
        },
        ...(publicSiteConfig.supportEmail !== null
          ? { email: publicSiteConfig.supportEmail }
          : {}),
        ...(publicSiteConfig.supportPhone !== null
          ? { telephone: publicSiteConfig.supportPhone }
          : {}),
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareApplicationId,
        name: publicSiteConfig.brandName,
        url: homeUrl,
        description:
          "Logiciel de facturation et de gestion commerciale : devis, factures, stock, clients, fournisseurs, paiements et gestion multi-entreprises, sur Windows et depuis un navigateur.",
        applicationCategory: "BusinessApplication",
        featureList: productOverviewFeatures.map(
          ({ title, description }) => `${title} : ${description}`,
        ),
        // Must stay identical to the node published under the same @id on
        // /logiciel-facturation-tunisie: one entity, described twice.
        operatingSystem: "Windows 10, Windows 11, Web",
        inLanguage: "fr",
        image: absoluteUrl(SOCIAL_IMAGE.url),
        publisher: {
          "@id": organizationId,
        },
        // Derived from the pricing cards rather than restated here, so the
        // structured price and the published price cannot diverge.
        offers: getStructuredPricingOffers().map((offer) => ({
          "@type": "Offer",
          name: offer.name,
          price: String(offer.price),
          priceCurrency: offer.priceCurrency,
          url: absoluteUrl("/pricing"),
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: offer.price,
            priceCurrency: offer.priceCurrency,
            unitText: offer.unitText,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Serialized from values this repository controls, never from input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default async function Page() {
  const reviews = await loadHomepageReviews();
  return (
    <>
      <HomepageStructuredData />
      <div className="homepage-sections">
        <HomepageNavigation variant="homeHero" />
        <FacturancePlusPage reviews={<HomepageReviews reviews={reviews} />} />
        <HomepageBlog />
      </div>
    </>
  );
}
