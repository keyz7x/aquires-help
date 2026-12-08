import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { cn } from "@/lib/utils"
import { categories, getArticle, getArticles, getArticlesByCategory } from "@/lib/content"

type Params = { category: string, slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getArticles().map((article) => ({ category: article.category, slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params
  const article = getArticle(category, slug)
  if (!article) return {}
  return { title: article.title, description: article.description }
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params
  const article = getArticle(category, slug)
  const categoryInfo = categories.find((c) => c.slug === category)
  if (!article || !categoryInfo) notFound()

  const siblings = getArticlesByCategory(category)

  return (
    <main className="mx-auto grid max-w-5xl gap-12 px-5 py-12 md:grid-cols-[14rem_1fr]">
      <nav aria-label={categoryInfo.title} className="text-sm">
        <Link href="/" className="text-muted hover:text-ink">
          All topics
        </Link>
        <p className="mt-4 font-semibold">{categoryInfo.title}</p>
        <ul className="mt-2 space-y-1 border-l border-line">
          {siblings.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/${category}/${item.slug}/`}
                aria-current={item.slug === slug ? "page" : undefined}
                className={cn(
                  "-ml-px block border-l py-1 pl-3",
                  item.slug === slug
                    ? "border-accent font-medium text-accent"
                    : "border-transparent text-muted hover:text-ink"
                )}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <article>
        <h1 className="text-3xl font-semibold tracking-tight">{article.title}</h1>
        {article.description && <p className="mt-2 text-lg text-muted">{article.description}</p>}
        <div className="prose prose-neutral mt-8 max-w-[68ch] prose-a:text-accent">
          <MDXRemote source={article.body} />
        </div>
      </article>
    </main>
  )
}
