"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { CtaLink } from "@/components/cta-link"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"
import { MenuIcon, XIcon } from "lucide-react"

function MenuGlyph({
  className,
  "aria-hidden": ariaHidden = true,
  "data-icon": dataIcon,
}: {
  className?: string
  "aria-hidden"?: boolean | "true" | "false"
  "data-icon"?: string
}) {
  return (
    <MenuIcon className={className} aria-hidden={ariaHidden} data-icon={dataIcon} />
  )
}

function XGlyph({
  className,
  "aria-hidden": ariaHidden = true,
  "data-icon": dataIcon,
}: {
  className?: string
  "aria-hidden"?: boolean | "true" | "false"
  "data-icon"?: string
}) {
  return (
    <XIcon className={className} aria-hidden={ariaHidden} data-icon={dataIcon} />
  )
}

type Cta = { label: string; href: string }

type Props = {
  navLinks?: Cta[]
  logoHref?: string
  logoAriaLabel?: string
  primaryCta?: Cta
  openMenuAriaLabel?: string
  closeMenuAriaLabel?: string
}

const defaultProps = {
  navLinks: [
    { label: "Products", href: "#" },
    { label: "Use cases", href: "#" },
    { label: "Docs", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  logoHref: "/",
  logoAriaLabel: "OpenDesign, to the start page",
  primaryCta: { label: "Get started", href: "#" },
  openMenuAriaLabel: "Open menu",
  closeMenuAriaLabel: "Close menu",
}

function NavMenuItems({
  items,
  className,
}: {
  items: Cta[]
  className?: string
}) {
  return (
    <div className={cn("-mx-3 flex flex-col gap-1 md:flex-row", className ?? "")}>
      {items.map(({ label, href }) => (
        <Link
          href={href}
          key={label}
          className={cn(buttonVariants({ variant: "ghost" }), "w-full justify-start px-3 text-foreground/70 hover:text-foreground md:w-auto md:px-3")}
          data-slot="button"
          data-variant="ghost"
        >
          {label}
        </Link>
      ))}
    </div>
  )
}

export function LpNavbar1({
  navLinks = defaultProps.navLinks,
  logoHref = defaultProps.logoHref,
  logoAriaLabel = defaultProps.logoAriaLabel,
  primaryCta = defaultProps.primaryCta,
  openMenuAriaLabel = defaultProps.openMenuAriaLabel,
  closeMenuAriaLabel = defaultProps.closeMenuAriaLabel,
}: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 0)
    }

    updateScrollState()
    window.addEventListener("scroll", updateScrollState, { passive: true })

    return () => window.removeEventListener("scroll", updateScrollState)
  }, [])

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)

  return (
    <nav
      className={cn(
        "sticky top-0 isolate z-50 border-b bg-background/95 py-3.5 backdrop-blur transition-[border-color] supports-[backdrop-filter]:bg-background/75 md:py-4",
        isScrolled
          ? "border-border/60"
          : "border-transparent"
      )}
    >
      <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-6 navbar-wrapper">
        <div className="flex items-center justify-between">
          <Link href={logoHref} aria-label={logoAriaLabel}>
            <Logo className="h-9 w-auto" />
          </Link>
          <Button
            variant="ghost"
            className="flex size-9 items-center justify-center md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? closeMenuAriaLabel : openMenuAriaLabel}
          >
            {isMenuOpen ? (
              <XGlyph />
            ) : (
              <MenuGlyph />
            )}
          </Button>
        </div>

        <div className="hidden w-full flex-row justify-end gap-8 md:flex">
          <NavMenuItems items={navLinks} />
          <CtaLink cta={primaryCta} className={cn(buttonVariants())} data-slot="button" />
        </div>

        {isMenuOpen && (
          <div className="flex w-full flex-col justify-end gap-5 pb-2.5 md:hidden">
            <NavMenuItems items={navLinks} />
            <CtaLink cta={primaryCta} className={cn(buttonVariants(), "w-full")} data-slot="button" />
          </div>
        )}
      </div>
    </nav>
  )
}
