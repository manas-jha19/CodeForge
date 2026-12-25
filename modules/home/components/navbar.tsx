"use client";

import { ModeToggle } from "@/components/mode-toggler";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { ArrowRight, Menu, Plus, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

interface NavbarProps {
  userRole?: string | null;
}

const navLinks = [
  { href: "/problems", label: "Problems" },
  { href: "/about", label: "About" },
  { href: "/profile", label: "Profile" },
];

export const Navbar = ({ userRole }: NavbarProps) => {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdmin = userRole === "ADMIN";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--nx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--ny", `${e.clientY - rect.top}px`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 transition-all duration-300 ease-out sm:px-6",
        scrolled ? "pt-2.5" : "pt-3.5",
      )}
    >
      <nav
        ref={navRef}
        onMouseMove={handleMouseMove}
        aria-label="Primary navigation"
        className={cn(
          "group/nav relative mx-auto w-full overflow-hidden rounded-2xl border backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-out",
          scrolled
            ? "max-w-5xl border-zinc-200/90 bg-white/80 ring-1 ring-zinc-950/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_32px_-10px_rgba(15,23,42,0.12)] dark:border-white/[0.13] dark:bg-[#070b14]/82 dark:ring-white/[0.03] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_42px_-12px_rgba(0,0,0,0.7)]"
            : "max-w-6xl border-zinc-200/75 bg-white/65 ring-1 ring-zinc-950/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_20px_-6px_rgba(15,23,42,0.06)] dark:border-white/[0.09] dark:bg-[#070b14]/55 dark:ring-white/[0.02] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_28px_-10px_rgba(0,0,0,0.45)]",
        )}
      >
        {/* Top 1px specular glass edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 to-transparent dark:via-cyan-400/50"
        />

        {/* Subtle desktop pointer-tracking glass reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100 md:block"
          style={{
            background:
              "radial-gradient(280px circle at var(--nx, 50%) var(--ny, 50%), rgba(56, 189, 248, 0.11), transparent 68%)",
          }}
        />

        {/* Main Bar */}
        <div className="relative flex h-[54px] items-center justify-between gap-2 px-3.5 sm:px-4 md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* LEFT: Brand */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="group/brand flex items-center gap-2.5 focus:outline-none"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/90 bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-200 group-hover/brand:border-blue-500/40 group-hover/brand:shadow-blue-500/15 dark:border-white/[0.12] dark:bg-white/[0.05] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:group-hover/brand:border-cyan-400/40">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-500/15 to-cyan-400/15 opacity-0 transition-opacity duration-200 group-hover/brand:opacity-100"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  fill="none"
                  width={19}
                  height={19}
                  className="relative shrink-0 transition-transform duration-200 group-hover/brand:scale-105"
                >
                  <defs>
                    <linearGradient
                      id="codeforge-nav-v10"
                      x1="5"
                      y1="5"
                      x2="43"
                      y2="43"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#38BDF8" />
                      <stop offset="0.52" stopColor="#6366F1" />
                      <stop offset="1" stopColor="#A855F7" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M30.5 5H17.5C10.6 5 5 10.6 5 17.5V30.5C5 37.4 10.6 43 17.5 43H30.5C37.4 43 43 37.4 43 30.5V24"
                    stroke="url(#codeforge-nav-v10)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20 17L13 24L20 31M28 17L35 24L28 31"
                    className="stroke-zinc-950 dark:stroke-white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="font-heading text-[15px] font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                Code
                <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-teal-200">
                  Forge
                </span>
              </span>
            </Link>
          </div>

          {/* CENTER: Dead-Center Typographic Links */}
          <div className="hidden items-center justify-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative inline-flex h-8 items-center rounded-xl px-3.5 text-[13.5px] font-medium transition-all duration-200",
                    isActive
                      ? "bg-zinc-900/[0.06] text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-zinc-950/[0.06] dark:bg-white/[0.09] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] dark:ring-white/[0.1]"
                      : "text-zinc-600 hover:bg-zinc-900/[0.04] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent dark:via-cyan-400"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: Unified 32px Controls */}
          <div className="flex items-center justify-end gap-2">
            <ModeToggle />

            <div
              aria-hidden="true"
              className="hidden h-4 w-px bg-zinc-300/80 dark:bg-white/[0.12] sm:block"
            />

            <Show when="signed-in">
              {isAdmin && (
                <Link href="/create-problem" className="hidden sm:inline-flex">
                  <Button
                    variant="outline"
                    size="sm"
                    className="group/create h-8 gap-1.5 rounded-xl border-zinc-200/90 bg-white/80 px-3 text-xs font-medium text-zinc-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all hover:border-blue-500/40 hover:bg-blue-50/60 hover:text-blue-700 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/[0.08] dark:hover:text-cyan-200"
                  >
                    <Plus className="h-3.5 w-3.5 text-blue-600 transition-transform duration-200 group-hover/create:rotate-90 dark:text-cyan-400" />
                    <span>Create Problem</span>
                  </Button>
                </Link>
              )}

              <div className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-zinc-300/80 transition hover:ring-blue-500/50 dark:ring-white/[0.14] dark:hover:ring-cyan-400/50">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "h-7 w-7",
                    },
                  }}
                />
              </div>
            </Show>

            <Show when="signed-out">
              <SignInButton>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden h-8 rounded-xl px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-900/[0.05] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white sm:inline-flex"
                >
                  Sign In
                </Button>
              </SignInButton>

              <SignUpButton>
                <Button
                  size="sm"
                  className="group/cta h-8 gap-1 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-3.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_14px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_6px_18px_rgba(6,182,212,0.35)]"
                >
                  <span>Sign Up</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </Button>
              </SignUpButton>
            </Show>

            {/* Mobile Toggle (Hidden on Desktop) */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-zinc-600 transition hover:bg-zinc-900/[0.05] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {mobileOpen && (
          <div className="relative border-t border-zinc-200/80 px-3.5 py-3 dark:border-white/[0.08] md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-zinc-900/[0.06] text-zinc-950 dark:bg-white/[0.09] dark:text-white"
                        : "text-zinc-600 hover:bg-zinc-900/[0.04] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white",
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-cyan-400" />
                    )}
                  </Link>
                );
              })}

              <Show when="signed-in">
                {isAdmin && (
                  <Link
                    href="/create-problem"
                    onClick={() => setMobileOpen(false)}
                    className="mt-1 flex items-center justify-center gap-1.5 rounded-xl border border-blue-500/25 bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300"
                  >
                    <Plus className="h-4 w-4" />
                    Create Problem
                  </Link>
                )}
              </Show>

              <Show when="signed-out">
                <div className="mt-1.5 border-t border-zinc-200/70 pt-2 dark:border-white/[0.08]">
                  <SignInButton>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-center rounded-xl"
                    >
                      Sign In
                    </Button>
                  </SignInButton>
                </div>
              </Show>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
