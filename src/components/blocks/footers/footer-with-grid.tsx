"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export function FooterWithGrid() {
  return (
    <div className="bg-[var(--color-background)] border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="border-b border-[var(--color-border)] pb-2">
          <div className="mb-10 max-w-xl">
            <Logo className="justify-start" />
            <p className="mb-4 text-sm text-[var(--color-muted-foreground)] font-[var(--font-sans)]">
              Advanced space education platform for ISRO and space technology learning.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 border-b border-[var(--color-border)] pb-10 pt-10 md:grid-cols-4">
          <ul className="text-base font-medium text-[var(--color-foreground)] font-[var(--font-sans)]">
            <li className="mb-4 text-sm font-bold text-[var(--color-foreground)]">
              Platform
            </li>
            {PLATFORM_LINKS.map((item, idx) => (
              <li key={"platform" + idx} className="mb-4 text-sm font-normal">
                <Link
                  href={item.href}
                  className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="text-base font-medium text-[var(--color-foreground)] font-[var(--font-sans)]">
            <li className="mb-4 text-sm font-bold text-[var(--color-foreground)]">
              Resources
            </li>
            {RESOURCES_LINKS.map((item, idx) => (
              <li key={"resources" + idx} className="mb-4 text-sm font-normal">
                <Link
                  href={item.href}
                  className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="text-base font-medium text-[var(--color-foreground)] font-[var(--font-sans)]">
            <li className="mb-4 text-sm font-bold text-[var(--color-foreground)]">
              Community
            </li>
            {COMMUNITY_LINKS.map((item, idx) => (
              <li key={"community" + idx} className="mb-4 text-sm font-normal">
                <Link
                  href={item.href}
                  className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="text-base font-medium text-[var(--color-foreground)] font-[var(--font-sans)]">
            <li className="mb-4 text-sm font-bold text-[var(--color-foreground)]">
              Support
            </li>
            {SUPPORT_LINKS.map((item, idx) => (
              <li key={"support" + idx} className="mb-4 text-sm font-normal">
                <Link
                  href={item.href}
                  className="text-[var(--color-muted-foreground)] hover:text-[var(--color-stellar-gold)] transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mb-4 pt-10 text-sm text-[var(--color-muted-foreground)] font-[var(--font-sans)]">
          &copy; {new Date().getFullYear()} CodeSpace Tutor. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

const PLATFORM_LINKS = [
  { title: "Features", href: "/features" },
  { title: "Mission Timeline", href: "/mission-timeline" },
  { title: "3D Explorer", href: "/3d-explorer" },
  { title: "Mission Builder", href: "/mission-builder" },
  { title: "AI Chat", href: "/ai-chat" },
  { title: "Assessment Suite", href: "/assessment-suite" },
];

const RESOURCES_LINKS = [
  { title: "Documentation", href: "/documentation" },
  { title: "API Reference", href: "/api-reference" },
  { title: "WebAR Guide", href: "/webar-guide" },
  { title: "Voice Commands", href: "/voice-commands" },
  { title: "Multilingual Support", href: "/multilingual-support" },
];

const COMMUNITY_LINKS = [
  { title: "Student Forum", href: "/student-forum" },
  { title: "Mission Voting", href: "/mission-voting" },
  { title: "Success Stories", href: "/success-stories" },
  { title: "Certificates", href: "/certificates" },
  { title: "Learning Analytics", href: "/learning-analytics" },
];

const SUPPORT_LINKS = [
  { title: "Help Center", href: "/help-center" },
  { title: "Contact Us", href: "/contact-us" },
  { title: "Technical Support", href: "/technical-support" },
  { title: "Accessibility", href: "/accessibility" },
  { title: "Privacy Policy", href: "/privacy-policy" },
];

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href="/"
      className={cn(
        "flex flex-shrink-0 items-center justify-center space-x-2 py-6 text-center text-2xl font-bold text-[var(--color-foreground)] selection:bg-[var(--color-stellar-gold)] font-[var(--font-sans)]",
        className
      )}
    >
      <div className="relative flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-card)] text-sm text-[var(--color-foreground)] antialiased md:h-6 md:w-6">
        <div className="absolute inset-x-0 -top-10 h-10 w-full rounded-full bg-[var(--color-stellar-gold)]/20 blur-xl" />
        <div className="relative z-20 text-sm text-[var(--color-stellar-gold)]">
          <Image
            src="/logo.png"
            height="50"
            width="50"
            alt="CodeSpace Tutor Logo"
            className="block dark:hidden"
          />
          <Image
            src="/logo-dark.png"
            height="50"
            width="50"
            alt="CodeSpace Tutor Logo"
            className="hidden dark:block"
          />
        </div>
      </div>
      <div
        className={cn(
          "flex items-center gap-2 font-[var(--font-sans)] text-xl text-[var(--color-foreground)]"
        )}
      >
        CodeSpace Tutor
      </div>
    </Link>
  );
};