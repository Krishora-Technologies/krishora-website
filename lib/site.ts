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
  phone: "+91-8108181629",
  email: "contact@krishoratech.com",
  founder: "Krishora Engineering Leadership",
  foundingYear: "2024",
  address: {
    street: "Bandra Kurla Complex (BKC) & Wagle Estate IT Corridor",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400051",
    country: "IN",
  },
  geo: {
    latitude: 19.076,
    longitude: 72.8777,
  },
  socials: [
    "https://share.google/goVKZOyVYLjk7IN6R",
    "https://www.linkedin.com/company/krishora",
    "https://twitter.com/krishoratech",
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
