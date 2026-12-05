import { ModeToggle } from "@/components/mode-toggler";
import { Button } from "@/components/ui/button";
import { UserRole } from "@/generated/prisma/enums";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Navbar = ({ userRole }: any) => {
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-5xl px-4">
      <div className="bg-white/70 dark:bg-black/40 backdrop-blur-md border border-gray-300/70 dark:border-white/20 rounded-2xl shadow-lg shadow-black/5 dark:shadow-black/20 transition-all duration-200 hover:bg-white/90 dark:hover:bg-black/50">
        <div className="px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              fill="none"
              width={36}
              height={36}
              className="shrink-0"
            >
              <defs>
                <linearGradient
                  id="forge"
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
                stroke="url(#forge)"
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
            <span className="font-bold text-2xl tracking-normal text-zinc-900 dark:text-white">
              Code<span className="text-blue-500">Forge</span>
            </span>
          </Link>

          <div className="flex flex-row items-center justify-center gap-x-5">
            <Link
              href="/problems"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-amber-600 cursor-pointer dark:hover:text-amber-400 transition-colors"
            >
              Problems
            </Link>

            <Link
              href="/about"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-amber-600 cursor-pointer dark:hover:text-amber-400 transition-colors"
            >
              About
            </Link>

            <Link
              href="/profile"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-amber-600 cursor-pointer dark:hover:text-amber-400 transition-colors"
            >
              Profile
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <Show when="signed-in">
              {userRole && userRole === UserRole.ADMIN && (
                <Link href="/create-problem">
                  <Button variant="outline" size="default">
                    Create Problem
                  </Button>
                </Link>
              )}
              <UserButton />
            </Show>
            <Show when="signed-out">
              <SignInButton />
              <SignUpButton>
                <Button
                  size="sm"
                  className="text-sm font-medium bg-amber-400 hover:bg-amber-500 text-white rounded-md"
                >
                  Sign Up
                </Button>
              </SignUpButton>
            </Show>
          </div>
        </div>
      </div>
    </nav>
  );
};
