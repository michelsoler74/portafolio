import React, { useState } from "react";
import Link from "next/link";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaRocket,
  FaCode,
  FaHardHat,
  FaMagic,
  FaGamepad,
  FaCamera,
  FaMobileAlt,
  FaEnvelope,
} from "react-icons/fa";
import { APPS, APP_CATEGORIES } from "../lib/portfolio-data";
import styles from "../styles/AppsShowcase.module.css";

const CATEGORY_ICONS = {
  "IA & Educación": FaMagic,
  Construcción: FaHardHat,
  Productividad: FaMobileAlt,
  Creadores: FaCamera,
  Gaming: FaGamepad,
};

export default function AppsShowcase({ showHeader = true }) {
  const [activeCategory, setActiveCategory] = useState("Todas");

  const featuredApp = APPS.find((app) => app.featured);
  const filteredApps = APPS.filter((app) => {
    if (activeCategory === "Todas") return !app.featured;
    return app.category === activeCategory;
  });

  return (
    <section id="apps" className={styles.section} aria-labelledby="apps-heading">
      <div className={styles.container}>
        {showHeader && (
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <FaRocket aria-hidden="true" /> Catálogo de Aplicaciones
            </span>
            <h2 id="apps-heading" className={styles.title}>
              Apps creadas en M-IA Studios
            </h2>
            <p className={styles.subtitle}>
              Herramientas reales que combinan Inteligencia Artificial,
              construcción y creatividad. Pruébalas en vivo o explora el código.
            </p>
          </div>
        )}

        {/* Filter Pills */}
        <div
          className={styles.filters}
          role="group"
          aria-label="Filtrar apps por categoría"
        >
          {APP_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`${styles.filterBtn} ${
                activeCategory === category ? styles.filterActive : ""
              }`}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured App Spotlight (shown when viewing "Todas") */}
        {activeCategory === "Todas" && featuredApp && (
          <article className={styles.featuredCard}>
            <div className={styles.featuredMedia}>
              {featuredApp.image ? (
                <img
                  src={featuredApp.image}
                  alt={`Vista previa de ${featuredApp.name}`}
                  className={styles.featuredImage}
                />
              ) : (
                <div className={styles.mediaPlaceholder}>
                  <FaRocket aria-hidden="true" />
                </div>
              )}
              <span className={styles.featuredBadge}>App Destacada</span>
            </div>

            <div className={styles.featuredBody}>
              <div className={styles.metaRow}>
                <span className={styles.categoryTag}>
                  {featuredApp.category}
                </span>
                <span className={styles.statusLive}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  {featuredApp.status}
                </span>
              </div>

              <h3 className={styles.featuredTitle}>{featuredApp.name}</h3>
              <p className={styles.featuredTagline}>{featuredApp.tagline}</p>
              <p className={styles.featuredDesc}>{featuredApp.description}</p>

              <div className={styles.tags}>
                {featuredApp.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.actions}>
                {featuredApp.liveUrl && (
                  <a
                    href={featuredApp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryBtn}
                  >
                    <span>Probar App ahora</span>
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                )}
                {featuredApp.repoUrl && (
                  <a
                    href={featuredApp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryBtn}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>Ver código</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Apps Grid */}
        <div className={styles.grid}>
          {filteredApps.map((app) => {
            const Icon = CATEGORY_ICONS[app.category] || FaCode;
            return (
              <article
                key={app.id}
                className={styles.card}
                style={{ "--app-accent": app.accent }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.cardIcon} aria-hidden="true">
                    <Icon />
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.categoryTag}>{app.category}</span>
                    <span className={styles.statusPill}>{app.status}</span>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{app.name}</h3>
                <p className={styles.cardTagline}>{app.tagline}</p>
                <p className={styles.cardDesc}>{app.description}</p>

                <div className={styles.tags}>
                  {app.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  {app.liveUrl ? (
                    <a
                      href={app.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryBtnSm}
                    >
                      <span>{app.primaryLabel || "Abrir App"}</span>
                      <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  ) : app.repoUrl ? (
                    <a
                      href={app.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryBtnSm}
                    >
                      <FaGithub aria-hidden="true" />
                      <span>Ver proyecto</span>
                    </a>
                  ) : (
                    <Link href="/contact" className={styles.secondaryBtnSm}>
                      <FaEnvelope aria-hidden="true" />
                      <span>Solicitar enlace / info</span>
                    </Link>
                  )}

                  {app.secondaryUrl && (
                    <a
                      href={app.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryBtnSm}
                    >
                      <span>{app.secondaryLabel || "Más info"}</span>
                      <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  )}

                  {app.tertiaryUrl && (
                    <a
                      href={app.tertiaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryBtnSm}
                    >
                      <span>{app.tertiaryLabel || "Enlace"}</span>
                      <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  )}

                  {app.liveUrl && app.repoUrl && !app.secondaryUrl && (
                    <a
                      href={app.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryBtnSm}
                      aria-label={`Código fuente de ${app.name} en GitHub`}
                    >
                      <FaGithub aria-hidden="true" />
                      <span>Código</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
