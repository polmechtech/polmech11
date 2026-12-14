import type { MetadataRoute } from "next";
import { getSitemapProducts, getOfferPath } from "@/lib/allegroOffers";
import { seoGuides } from "@/lib/seoGuides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const products = getSitemapProducts();

  return [
    {
      url: "https://polmech.tech/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://polmech.tech/kategoria/luparka-przekladniowa",
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: "https://polmech.tech/dostawa",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://polmech.tech/zwroty-i-reklamacje",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://polmech.tech/o-nas",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://polmech.tech/poradnik",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...seoGuides.map((guide) => ({
      url: `https://polmech.tech/poradnik/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `https://polmech.tech${getOfferPath(product)}`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
  ];
}
