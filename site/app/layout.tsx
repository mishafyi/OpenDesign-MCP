import type { Metadata } from "next"
import { Inter_Tight } from "next/font/google"
import Script from "next/script"

import "./globals.css"
import { Footer1 } from "@/components/blocks/footers/footer-1"
import { LpNavbar1 } from "@/components/blocks/lp-navbars/lp-navbar-1"
import { NEEDS, REGISTRIES } from "@/lib/catalog"
import { GITHUB_URL, SITE_URL } from "@/lib/links"

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "shadcn components by need, the best of every registry: OpenDesign",
  description: `${NEEDS.length} things a website or app needs, each with the best components from ${REGISTRIES} shadcn registries: live demos, GitHub stars and the command that installs them.`,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang="en" className={`${interTight.variable} font-sans antialiased`}>
      <body>
        <LpNavbar1 navLinks={[{ label: "All components", href: "/#needs" }, { label: "GitHub", href: GITHUB_URL }]} primaryCta={{ label: "Add to your agent", href: "/#agent" }} />
        <main>{children}</main>
        <Footer1
          mainNavLinks={[{ label: "All components", href: "/#needs" }, { label: "For your agent", href: "/#agent" }, { label: "GitHub", href: GITHUB_URL }, { label: "Report a mistake", href: `${GITHUB_URL}/issues` }]}
          legalLinks={[{ label: "Privacy policy", href: "/privacy/" }]}
          copyrightSite={{ name: "OpenDesign", href: "/" }}
        />
        {/* Google Analytics behind the owner's shared consent banner, counted with myclaudeapp.com: https://myclaudeapp.com/consent/consent.js says how. */}
        <Script src="https://myclaudeapp.com/consent/consent.js" data-ga="G-190546DQJK" strategy="afterInteractive" />
      </body>
    </html>
  )
}
