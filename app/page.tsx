import Link from "next/link"
import { SearchBox } from "@/components/search-box"
import { categories, getArticlesByCategory, getSearchItems } from "@/lib/content"

export default function HomePage() {
  const items = getSearchItems()

  return (
    <main className="mx-auto max-w-5xl px-5 pb-8 pt-16">
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
        How can we help?
      </h1>
      <div className="mt-8 max-w-xl">
        <SearchBox items={items} large />
      </div>

      <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {categories.map((category) => {
          const articles = getArticlesByCategory(category.slug)
          return (
            <section key={category.slug} className="border-t border-ink pt-4">
              <h2 className="text-lg font-semibold">{category.title}</h2>
              <p className="mt-1 text-sm text-muted">{category.description}</p>
              <ul className="mt-4 space-y-2">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/${category.slug}/${article.slug}/`}
                      className="text-accent underline-offset-2 hover:underline"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </main>
  )
}
