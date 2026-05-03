import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Reddit App Blocker — Browse Reddit Without App Prompts",
  description: "Browser extension that bypasses Reddit's aggressive mobile app install prompts. Browse Reddit freely on mobile."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="88f31aa8-50fc-40fa-b58e-e40018314473"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
