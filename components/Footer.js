import React from "react";
import Link from "next/link";
import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { SITE_INFO, SOCIAL_CHANNELS } from "../lib/portfolio-data";
import styles from "../styles/Footer.module.css";

const ICONS = {
  youtube: FaYoutube,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  linkedin: FaLinkedin,
  github: FaGithub,
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brandLink}>
            <span className={styles.brandMark}>M-IA</span>
            <span>{SITE_INFO.brand}</span>
          </Link>
          <p className={styles.tagline}>
            Apps prácticas con Inteligencia Artificial y contenido creado por{" "}
            {SITE_INFO.author}.
          </p>
        </div>

        <div className={styles.linksCol}>
          <h3 className={styles.heading}>Explorar</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/apps">Mis Apps</Link>
            </li>
            <li>
              <Link href="/#canales">Canales M-IA Studios</Link>
            </li>
            <li>
              <Link href="/gallery">Galería IA</Link>
            </li>
            <li>
              <Link href="/videos">Videos</Link>
            </li>
            <li>
              <Link href="/songs">Música</Link>
            </li>
            <li>
              <Link href="/about">Sobre mí</Link>
            </li>
            <li>
              <Link href="/contact">Contacto</Link>
            </li>
          </ul>
        </div>

        <div className={styles.socialCol}>
          <h3 className={styles.heading}>Canales Oficiales</h3>
          <div className={styles.socialGrid}>
            {SOCIAL_CHANNELS.map((channel) => {
              const Icon = ICONS[channel.id];
              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialPill}
                  aria-label={`${channel.name} (${channel.handle})`}
                >
                  {Icon && <Icon aria-hidden="true" />}
                  <span>{channel.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} {SITE_INFO.brand} · {SITE_INFO.author}.
          Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
