import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const CONTENT_DIR = path.join(process.cwd(), "content")

export type Category = {
  slug: string
  title: string
  description: string
}

// Poradie a názvy kategórií. Priečinok v content/ musí mať rovnaký slug.
export const categories: Category[] = [
  { slug: "ai-automation", title: "AI & automation", description: "Workflows, integrations and AI agents that remove manual work." },
  { slug: "seo-geo", title: "SEO & GEO", description: "Get found on Google and in AI chat answers." },
  { slug: "web-development", title: "Web development", description: "Websites and web apps built and maintained by us." },
  { slug: "marketing", title: "Marketing", description: "AI ads, reviews, AI UGC and marketing plans." },
  { slug: "data-analytics", title: "Data & analytics", description: "Tracking, dashboards and reporting." },
]

export type Article = {
  category: string
  slug: string
  title: string
  description: string
  order: number
  body: string
}

export type SearchItem = {
  title: string
  description: string
  href: string
  category: string
  text: string
}

export function getArticles(): Article[] {
  const articles: Article[] = []

  for (const category of categories) {
    const dir = path.join(CONTENT_DIR, category.slug)
    if (!fs.existsSync(dir)) continue

    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue
      const raw = fs.readFileSync(path.join(dir, file), "utf8")
      const { data, content } = matter(raw)

      articles.push({
        category: category.slug,
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? file),
        description: String(data.description ?? ""),
        order: Number(data.order ?? 100),
        body: content,
      })
    }
  }

  return articles.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
}

export function getArticlesByCategory(slug: string) {
  return getArticles().filter((article) => article.category === slug)
}

export function getArticle(category: string, slug: string) {
  return getArticles().find((a) => a.category === category && a.slug === slug)
}

export function getSearchItems(): SearchItem[] {
  return getArticles().map((article) => ({
    title: article.title,
    description: article.description,
    href: `/${article.category}/${article.slug}/`,
    category: categories.find((c) => c.slug === article.category)?.title ?? "",
    text: article.body.replace(/[#*`>\[\]()_-]/g, " ").replace(/\s+/g, " ").slice(0, 1500),
  }))
}
