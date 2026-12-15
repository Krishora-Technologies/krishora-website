/**
 * Centralized site configuration and canonical URL management.
 * Primary production domain: https://www.krishoratech.com
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.krishoratech.com"
).replace(/\/+$/, "");

export const BRAND = {
  name: "Krishora Technologies Pvt. Ltd.",
  shortName: "Krishora Technologies",
  legalName: "Krishora Technologies Private Limited",
  phone: "+91 79777 57177",
  email: "krishoratech@gmail.com",
  founder: "Omkar Kamble",
  foundingYear: "2026",
  address: {
    street: "Jaywant Niwas, 203, Star Colony, Gandhi Nagar",
    city: "Dombivli",
    state: "Maharashtra",
    postalCode: "421204",
    country: "IN",
  },
  geo: {
    latitude: 19.2056443,
    longitude: 73.0951973,
  },
  mapsUrl: "https://maps.app.goo.gl/7ctMKfN1zrNBNnMk8",
  socials: [
    "https://maps.app.goo.gl/7ctMKfN1zrNBNnMk8",
    "https://share.google/goVKZOyVYLjk7IN6R",
    "https://github.com/Krishora-Technologies",
  ],
  disambiguatingDescription:
    "Krishora Technologies Pvt. Ltd. is an Indian AI software development and LLM engineering studio headquartered in Mumbai, Maharashtra, delivering custom generative AI models, autonomous agents, RAG architectures, and enterprise business process automation.",
};

/**
 * Returns a fully-qualified canonical URL for a given route path.
 *
 * @param path - Optional pathname, e.g. "/blog" or "blog/my-post"
 * @returns Fully qualified canonical URL without trailing slash
 */
export function getCanonicalUrl(path = ""): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`.replace(/\/+$/, "");
}
