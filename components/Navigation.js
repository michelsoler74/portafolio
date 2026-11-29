import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { FaBars } from "react-icons/fa";
import { SITE_INFO } from "../lib/portfolio-data";
import styles from "../styles/Navigation.module.css";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/apps", label: "Apps" },
  { href: "/#canales", label: "Canales" },
  { href: "/gallery", label: "Galería" },
  { href: "/videos", label: "Videos" },
  { href: "/songs", label: "Música" },
  { href: "/about", label: "Sobre mí" },
  { href: "/contact", label: "Contacto" },
];

export default function Navigation() {
  const router = useRouter();
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const lastWidthRef = useRef(0);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const syncLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const isCurrentlyWide = header.classList.contains(styles.isWide);

      // Avoid layout thrashing when shrinking while already collapsed
      if (!force && !isCurrentlyWide && currentWidth <= lastWidthRef.current) {
        lastWidthRef.current = currentWidth;
        return;
      }
      lastWidthRef.current = currentWidth;

      const wasOpen =
        menu.matches &&
        (menu.matches(":popover-open") || menu.classList.contains(":popover-open"));

      header.classList.add(styles.isMeasuring);
      header.classList.add(styles.isWide);
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (!fits) {
        header.classList.remove(styles.isWide);
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch (_) {
            // Ignore if already open or unsupported
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove(styles.isMeasuring);
      });
    };

    syncLayout(true);

    let rafId = null;
    const observer = new ResizeObserver(() => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        syncLayout(false);
      });
    });
    observer.observe(header);
    observer.observe(menu);

    const handleRouteDone = () => {
      if (
        menu.hasAttribute("popover") &&
        typeof menu.hidePopover === "function"
      ) {
        try {
          menu.hidePopover();
        } catch (_) {
          // Ignore if already closed
        }
      }
    };

    router.events.on("routeChangeComplete", handleRouteDone);
    router.events.on("hashChangeComplete", handleRouteDone);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      router.events.off("routeChangeComplete", handleRouteDone);
      router.events.off("hashChangeComplete", handleRouteDone);
    };
  }, [router.events]);

  const handleNavClick = () => {
    const menu = menuRef.current;
    if (
      menu &&
      menu.hasAttribute("popover") &&
      typeof menu.hidePopover === "function"
    ) {
      try {
        menu.hidePopover();
      } catch (_) {
        // Ignore
      }
    }
  };

  return (
    <header ref={headerRef} className={styles.siteHeader}>
      <div ref={innerRef} className={styles.headerInner}>
        <Link href="/" className={styles.siteLogo}>
          <span className={styles.logoBadge}>M-IA</span>
          <span className={styles.logoText}>{SITE_INFO.brand}</span>
        </Link>

        <nav className={styles.siteNav} aria-label="Navegación principal">
          <button
            className={styles.menuButton}
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <FaBars aria-hidden="true" />
            <span>Menú</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className={styles.siteMenu}
            {...{ popover: "auto" }}
          >
            {NAV_LINKS.map((item) => {
              const isCurrent =
                item.href === "/"
                  ? router.pathname === "/"
                  : !item.href.includes("#") && router.pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={handleNavClick}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
