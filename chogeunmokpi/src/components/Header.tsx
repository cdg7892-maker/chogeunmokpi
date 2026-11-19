"use client";

import Image from "next/image";
import { SITE_NAME, SITE_REGION_NAME, SITE_CLINIC_NAME } from "@/lib/site-identity";
import Link from "next/link";
import { useState } from "react";
import { programs } from "@/lib/site-data";

type MenuKey = "about" | "programs" | "community" | null;

const aboutLinks = [
  { href: "/about/doctors", label: "의료진 소개" },
  { href: "/about/location", label: "오시는 길" },
  { href: "/about/notices", label: "병원 공지" },
];

const communityLinks = [
  { href: "/community/reviews", label: "치료후기" },
  { href: "/community/column", label: "건강칼럼" },
  { href: "/community/guide", label: "건강가이드" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper-soft/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" aria-label={SITE_NAME} className="flex items-center gap-2.5">
          <span className="relative h-9 w-7">
            <Image
              src="/logo-icon.png"
              alt={`${SITE_NAME} 로고`}
              fill
              sizes="28px"
              className="object-contain"
              priority
            />
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-xl tracking-tight text-ink lg:text-2xl">
              <span className="block font-sans text-xs leading-4 text-ink-soft">{SITE_REGION_NAME}</span>
              {SITE_CLINIC_NAME}
            </span>
            <span className="hidden text-[11px] tracking-wide text-ink-soft/60 md:inline">
              Since 1994
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setOpenMenu(null)}
        >
          <NavGroup
            label="병원소개"
            active={openMenu === "about"}
            onEnter={() => setOpenMenu("about")}
          >
            <DropdownPanel links={aboutLinks} />
          </NavGroup>

          <NavGroup
            label="진료과목"
            active={openMenu === "programs"}
            onEnter={() => setOpenMenu("programs")}
          >
            <DropdownPanel
              links={[
                { href: "/programs", label: "전체보기" },
                ...programs.map((p) => ({
                  href: `/programs/${p.slug}`,
                  label: p.title,
                })),
              ]}
              highlightFirst
              dividerAfterFirst
            />
          </NavGroup>

          <NavGroup
            label="커뮤니티"
            active={openMenu === "community"}
            onEnter={() => setOpenMenu("community")}
          >
            <DropdownPanel links={communityLinks} />
          </NavGroup>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/reserve"
            className="ch-btn-primary hidden px-5 py-2.5 md:inline-flex"
          >
            진료 예약하기
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            aria-label="메뉴 열기"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">메뉴</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-line bg-paper-soft px-5 py-4 md:hidden">
          <MobileGroup title="병원소개" links={aboutLinks} />
          <MobileGroup
            title="진료과목"
            links={[
              { href: "/programs", label: "전체보기" },
              ...programs.map((p) => ({
                href: `/programs/${p.slug}`,
                label: p.title,
              })),
            ]}
          />
          <MobileGroup title="커뮤니티" links={communityLinks} />
          <Link
            href="/reserve"
            className="ch-btn-primary mt-2 flex px-5 py-3"
            onClick={() => setMobileOpen(false)}
          >
            초근목피한의원 진료 예약하기
          </Link>
        </div>
      )}
    </header>
  );
}

function NavGroup({
  label,
  active,
  onEnter,
  children,
}: {
  label: string;
  active: boolean;
  onEnter: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative" onMouseEnter={onEnter}>
      <button
        className={`flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium transition ${
          active ? "text-root" : "text-ink-soft hover:text-ink"
        }`}
      >
        {label}
        <svg
          className={`h-3 w-3 transition-transform duration-200 ${
            active ? "rotate-180" : ""
          }`}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {active && (
        <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
          {children}
        </div>
      )}
    </div>
  );
}

function DropdownPanel({
  links,
  highlightFirst,
  dividerAfterFirst,
}: {
  links: { href: string; label: string }[];
  highlightFirst?: boolean;
  dividerAfterFirst?: boolean;
}) {
  return (
    <div className="w-64 rounded-2xl border border-line bg-card p-2 shadow-md shadow-ink/5">
      {links.map((link, i) => (
        <div key={link.href}>
          <Link
            href={link.href}
            className={`block rounded-lg px-3 py-2 text-sm transition hover:bg-paper ${
              highlightFirst && i === 0
                ? "font-semibold text-ink hover:text-ink"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
          {dividerAfterFirst && i === 0 && (
            <div className="my-1.5 h-px bg-line" />
          )}
        </div>
      ))}
    </div>
  );
}

function MobileGroup({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="border-b border-line/60 py-3 last:border-none">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-soft/70">
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="ch-pill px-3 py-1.5"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
