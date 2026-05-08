"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { Menu, X  } from "lucide-react";
import { Button } from "../ui/button";

const navlinks: { name: string; link: string; hasDropdown?: boolean }[] = [
  { name: "How it works", link: "/how-it-works" },
  { name: "Testimonials", link: "/testimonials" },
  { name: "Pricing", link: "/pricing" },
];

const capabilityItems: { name: string; link: string }[] = [];
const solutionItems: { name: string; link: string }[] = [];

export const Navbar = () => {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 font-semibold lg:static lg:translate-x-0"
        >
          <span>Pioneer</span>
        </Link>
        
        <div ref={dropdownRef} className="hidden lg:flex lg:items-center lg:gap-8">
          {navlinks.map((nav, index) => (
            <div key={index} className="relative">
              {nav.hasDropdown ? (
                <button
                  onClick={() => setOpenDropdown(openDropdown === nav.name ? null : nav.name)}
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav.name}
                  <CaretDownIcon className={`size-4 transition-transform ${openDropdown === nav.name ? "rotate-180" : ""}`} />
                </button>
              ) : (
                <Link
                  href={nav.link}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav.name}
                </Link>
              )}
              
              {openDropdown === nav.name && (
                <div className="absolute top-full left-0 mt-2 w-64 rounded-lg border bg-background shadow-lg py-2 animate-in fade-in-0 zoom-in-95">
                  {nav.name === "Capabilities" && capabilityItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.link}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                  {nav.name === "Solutions" && solutionItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.link}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Button onClick={() => router.push("/contact")}>Book a call</Button>
      </div>

      {mobileOpen && (
        <div className="border-t lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-4">
              {navlinks.map((nav, index) => (
                <div key={index}>
                  <Link
                    href={nav.link}
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {nav.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
