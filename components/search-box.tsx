"use client"

import Fuse from "fuse.js"
import Link from "next/link"
import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import type { SearchItem } from "@/lib/content"

export function SearchBox({ items, large = false }: { items: SearchItem[], large?: boolean }) {
  const [query, setQuery] = useState("")

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "title", weight: 3 },
          { name: "description", weight: 2 },
          { name: "text", weight: 1 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [items]
  )

  const trimmed = query.trim()
  const results = trimmed.length > 1 ? fuse.search(trimmed).slice(0, 6) : []

  return (
    <div className="relative w-full">
      <label htmlFor="help-search" className="sr-only">
        Search help articles
      </label>
      <input
        id="help-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search help articles"
        autoComplete="off"
        className={cn(
          "w-full rounded-lg border border-line bg-white px-4 text-ink placeholder:text-muted",
          large ? "h-14 text-lg" : "h-10 text-sm"
        )}
      />

      {trimmed.length > 1 && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-lg border border-line bg-white shadow-lg">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted">
              {`No articles match "${trimmed}". Try a shorter or different word.`}
            </p>
          ) : (
            <ul>
              {results.map(({ item }) => (
                <li key={item.href} className="border-b border-line last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={() => setQuery("")}
                    className="block px-4 py-3 hover:bg-paper"
                  >
                    <span className="block font-medium text-ink">{item.title}</span>
                    <span className="block text-sm text-muted">{item.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
