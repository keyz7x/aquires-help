import type { Metadata } from "next"
import Link from "next/link"
import { Schibsted_Grotesk } from "next/font/google"
import { SearchBox } from "@/components/search-box"
import { getSearchItems } from "@/lib/content"
import "./globals.css"

const font = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-schibsted" })

export const metadata: Metadata = {
  metadataBase: new URL("https://help.aquires.ai"),
  title: { default: "Aquires Help", template: "%s | Aquires Help" },
  description: "Guides and answers for Aquires.ai services.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const items = getSearchItems()

  return (
    <html lang="en" className={font.variable}>
      <body className="min-h-screen antialiased">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-5xl items-center gap-6 px-5 py-3">
            <Link href="/" className="shrink-0 font-semibold tracking-tight">
              Aquires Help
            </Link>
            <div className="hidden flex-1 sm:block sm:max-w-sm">
              <SearchBox items={items} />
            </div>
            <a href="https://aquires.ai" className="ml-auto text-sm text-muted hover:text-ink">
              aquires.ai
            </a>
          </div>
        </header>
        {children}
        <footer className="mx-auto max-w-5xl px-5 py-12 text-sm text-muted">
          Can&apos;t find an answer?{" "}
          <a href="https://aquires.ai/contact" className="text-accent underline underline-offset-2">
            Contact us
          </a>
        </footer>
      </body>
    </html>
  )
}
