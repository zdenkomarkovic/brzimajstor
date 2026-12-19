import type { MetadataRoute } from "next";
import { SITE_URL, SERVICES, LOCATIONS } from "@/lib/constants";
import { EXTRA_SERVICES } from "@/lib/extraServices";

// Namerno bez lastModified/changeFrequency/priority: ranije je svaka stranica
// dobijala datum builda, sto Google ocitava kao netacan podatak. Ako se doda
// stvarni datum izmene po stranici, vratiti lastModified.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...SERVICES.map((service) => ({ url: `${SITE_URL}/${service.slug}` })),
    ...EXTRA_SERVICES.map((service) => ({ url: `${SITE_URL}/${service.slug}` })),
    ...LOCATIONS.map((location) => ({ url: `${SITE_URL}/${location.slug}` })),
    { url: `${SITE_URL}/o-nama` },
    { url: `${SITE_URL}/cene` },
    { url: `${SITE_URL}/politika-privatnosti` },
    { url: `${SITE_URL}/kontakt` },
  ];
}
