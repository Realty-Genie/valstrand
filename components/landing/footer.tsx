"use client";

import Image from "next/image";
import Link from "next/link";
import { LinkedinLogo, TwitterLogo, GithubLogo } from "@phosphor-icons/react/dist/ssr";

const footerLinks = [
  { name: "How it works", link: "#how-it-works" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Pricing", link: "#pricing" },
  { name: "Book a call", link: "#book-a-call" },
  { name: "Privacy Policy", link: "/privacy" },
  { name: "Terms", link: "/terms" },
];

const socialLinks = [
  { icon: LinkedinLogo, href: "#" },
  { icon: TwitterLogo, href: "#" },
  { icon: GithubLogo, href: "#" },
];

export const Footer = () => {
  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span>Pioneer</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              LinkedIn Reputation Management for Executives.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Company</h3>
            <div className="mt-4 flex flex-col gap-2">
              {footerLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.link}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Contact</h3>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <span>hello@pioneer.com</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Follow Us</h3>
            <div className="mt-4 flex gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <social.icon className="size-5" weight="duotone" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center text-sm text-muted-foreground sm:flex-row">
          <span>© 2026 Pioneer · LinkedIn Reputation Management for Executives</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
