import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  coverImage?: string;
  content: string;
};

function inferBlogCategory(slug: string, explicit?: string): string {
  if (explicit) return explicit;
  const s = slug.toLowerCase();
  if (s.includes("agentic") || s.includes("ai-agent")) return "Agentic AI";
  if (
    s.includes("ai-chat") ||
    s.includes("ai-automation") ||
    s.includes("ai-app")
  ) {
    return "AI & Automation";
  }
  if (
    s.includes("flutter") ||
    s.includes("mobile-app") ||
    s.includes("testing")
  ) {
    return "App & Engineering";
  }
  if (
    s.includes("hotel") ||
    s.includes("restaurant") ||
    s.includes("medical") ||
    s.includes("inventory") ||
    s.includes("whatsapp") ||
    s.includes("erp") ||
    s.includes("crm") ||
    s.includes("accounting") ||
    s.includes("billing") ||
    s.includes("tally")
  ) {
    return "Industry Software";
  }
  return "Custom Software";
}

export function getPostSlugs() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  return fs.readdirSync(postsDirectory);
}

export function getPostBySlug(slug: string): BlogPost {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = path.join(postsDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title || "Untitled",
    date: data.date || "",
    author: data.author || "Krishora Technologies",
    excerpt: data.excerpt || "",
    category: inferBlogCategory(realSlug, data.category),
    coverImage: data.coverImage,
    content,
  };
}

export function getAllPosts(): BlogPost[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    // sort posts by date in descending order
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
  return posts;
}
