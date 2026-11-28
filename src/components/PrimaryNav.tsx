"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { donateNav, isCurrentSection, primaryNav } from "@/lib/navigation";
import { ButtonLink } from "./Button";
import styles from "./PrimaryNav.module.css";

export function PrimaryNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const toggle = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating to another page.
  if (open && openedAt !== pathname) setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (item: (typeof primaryNav)[number]) =>
    isCurrentSection(pathname, item) ? (pathname === item.href ? "page" : "true") : undefined;

  return (
    <nav className={styles.band} aria-label="Main">
      <div className={styles.inner}>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => {
            setOpenedAt(pathname);
            setOpen((v) => !v);
          }}
        >
          <span className={styles.icon} aria-hidden="true" data-open={open} />
          Menu
        </button>

        <ul className={styles.list} role="list">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link} aria-current={current(item)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ButtonLink
          href={donateNav.href}
          className={styles.donate}
          aria-current={isCurrentSection(pathname, donateNav) ? (pathname === donateNav.href ? "page" : "true") : undefined}
        >
          {donateNav.label}
        </ButtonLink>
      </div>

      <div id="site-menu" className={styles.menu} hidden={!open}>
        <ul role="list">
          <li>
            <Link href="/" className={styles.menuLink} aria-current={pathname === "/" ? "page" : undefined}>
              Home
            </Link>
          </li>
          {[...primaryNav, donateNav].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.menuLink} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
              {item.children && (
                <ul role="list" className={styles.sub}>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={styles.subLink}
                        aria-current={pathname === child.href ? "page" : undefined}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
