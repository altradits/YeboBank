"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import LogoMark from "@/components/ui/LogoMark";
import { useRate } from "@/lib/rate-context";
import { num } from "@/lib/format";
import QuickProductModal, { type ProductType } from "./QuickProductModal";

interface NavLink {
  id: string;
  label: string;
  action: "modal" | "anchor";
  icon: string;
  href?: string;
  product?: ProductType;
}

const NAV_LINKS: NavLink[] = [
  { id: "send", label: "Send", action: "modal", icon: "ti-send", product: "send" },
  { id: "save", label: "Save", action: "modal", icon: "ti-lock", product: "savings" },
  { id: "deposit", label: "Deposit", action: "modal", icon: "ti-device-mobile", product: "mpesa" },
  { id: "pool", label: "Pool", action: "modal", icon: "ti-users", product: "chama" },
  { id: "invest", label: "Invest", action: "modal", icon: "ti-trending-up", product: "invest" },
  { id: "convert", label: "Convert", action: "anchor", icon: "ti-exchange", href: "#convert" },
];

export default function SiteNav() {
  const router = useRouter();
  const rate = useRate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductType>("savings");

  // Delayed panel unmount so the close animation can play before removal.
  const [panelRendered, setPanelRendered] = useState(false);
  const [panelClosing, setPanelClosing] = useState(false);

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY > 30;
    setScrolled(last);
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const next = window.scrollY > 30;
        if (next !== last) {
          last = next;
          setScrolled(next);
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      setPanelRendered(true);
      setPanelClosing(false);
      return;
    }
    if (!panelRendered) return;
    setPanelClosing(true);
    const t = setTimeout(() => {
      setPanelRendered(false);
      setPanelClosing(false);
    }, 190);
    return () => clearTimeout(t);
  }, [mobileMenuOpen, panelRendered]);

  const launchProductModal = (product: ProductType) => {
    setSelectedProduct(product);
    setMobileMenuOpen(false);
    setQuickModalOpen(true);
  };

  return (
    <>
      <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`} aria-label="Primary">
        <div className="wrap nav-wrap">
          {/* Brand Logo */}
          <Link href="/" className="brand">
            <LogoMark size={34} />
            <span className="brand-text">YeboBank</span>
          </Link>

          {/* Verb-Based Primary Navigation Links */}
          <div className="navlinks">
            {NAV_LINKS.map((link) => {
              if (link.action === "modal" && link.product) {
                return (
                  <button
                    key={link.id}
                    type="button"
                    className="nav-link-direct"
                    onClick={() => launchProductModal(link.product!)}
                  >
                    {link.label}
                  </button>
                );
              }
              return (
                <a key={link.id} href={link.href} className="nav-link-direct">
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="navactions">
            {/* Live 2050 price pulse */}
            <span className="nav-live-pill" aria-label={`Bitcoin price $${num(rate.btcUsd)}`}>
              <span className="pulse-dot" aria-hidden="true" />
              ${num(rate.btcUsd)}
            </span>
            {/* Primary Onboarding CTA */}
            <button
              type="button"
              className="nav-sell-btn"
              onClick={() => router.push("/register")}
            >
              <span>Open Account</span>
            </button>

            {/* Sign In */}
            <button
              type="button"
              className="nav-signin-btn"
              onClick={() => router.push("/login")}
            >
              Sign In
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <i className={`ti ${mobileMenuOpen ? "ti-x" : "ti-menu-2"}`} />
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {panelRendered && (
          <div
            className="mobile-nav-panel"
            data-closing={panelClosing || undefined}
          >
            <div className="mobile-nav-products">
              <span className="mobile-nav-label">Core Features</span>
              {NAV_LINKS.map((link) => {
                const handleClick = () => {
                  if (link.action === "modal" && link.product) {
                    launchProductModal(link.product);
                  } else if (link.action === "anchor" && link.href) {
                    setMobileMenuOpen(false);
                    router.push("/" + link.href);
                  }
                };

                return (
                  <button
                    key={link.id}
                    className="mobile-prod-item"
                    onClick={handleClick}
                  >
                    <i className={`ti ${link.icon}`} />
                    <div className="mobile-prod-text">
                      <div className="mobile-prod-name">
                        {link.label}
                      </div>
                    </div>
                    <i className="ti ti-chevron-right mobile-prod-arr" />
                  </button>
                );
              })}
            </div>

            <div className="mobile-nav-footer">
              <button
                className="btn btn-gold btn-block"
                onClick={() => router.push("/register")}
              >
                ⚡ Open Free Account
              </button>
              <button
                className="btn btn-ghost btn-block"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/login");
                }}
              >
                Sign In to Dashboard
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Global Quick Product Launcher Modal */}
      <QuickProductModal
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        initialProduct={selectedProduct}
      />
    </>
  );
}
