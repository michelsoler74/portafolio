import React from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaGithub,
  FaArrowRight,
  FaExternalLinkAlt,
  FaRocket,
  FaBroadcastTower,
  FaFlask,
} from "react-icons/fa";
import AppsShowcase from "../components/AppsShowcase";
import YouTubeFeed from "../components/YouTubeFeed";
import { getLatestYouTubeVideos } from "../lib/youtube";
import {
  SITE_INFO,
  SOCIAL_CHANNELS,
  CREATIVE_LAB,
} from "../lib/portfolio-data";
import styles from "../styles/Home.module.css";

const CHANNEL_ICONS = {
  youtube: FaYoutube,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  linkedin: FaLinkedin,
  github: FaGithub,
};

export default function Home({ youtubeVideos = [] }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>
          {SITE_INFO.brand} | {SITE_INFO.author} — Apps con IA y Canales
        </title>
        <meta name="description" content={SITE_INFO.description} />
        <meta
          property="og:title"
          content={`${SITE_INFO.brand} · Apps con IA y Canales de ${SITE_INFO.author}`}
        />
        <meta property="og:description" content={SITE_INFO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_INFO.siteUrl} />
        <meta
          property="og:image"
          content={`${SITE_INFO.siteUrl}${SITE_INFO.avatar}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        {/* HERO LAUNCHPAD */}
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.profilePill}>
              <Image
                src={SITE_INFO.avatar}
                alt={SITE_INFO.author}
                width={36}
                height={36}
                className={styles.heroAvatar}
                priority
              />
              <span>
                <strong>{SITE_INFO.brand}</strong> · por {SITE_INFO.author}
              </span>
            </div>

            <h1 className={styles.heroTitle}>
              Apps prácticas con{" "}
              <span className={styles.highlight}>Inteligencia Artificial</span>{" "}
              y comunidad en directo
            </h1>

            <p className={styles.heroDescription}>
              Más de 30 años en construcción unidos a la programación y la IA.
              Aquí puedes probar las aplicaciones que voy creando y seguir todo
              el contenido de <strong>{SITE_INFO.brand}</strong>.
            </p>

            <div className={styles.heroActions}>
              <a href="#apps" className={styles.primaryCta}>
                <FaRocket aria-hidden="true" />
                <span>Explorar mis Apps</span>
              </a>
              <a href="#canales" className={styles.secondaryCta}>
                <FaBroadcastTower aria-hidden="true" />
                <span>Ver mis Canales</span>
              </a>
            </div>

            {/* Quick Social Strip */}
            <div
              className={styles.quickSocials}
              aria-label="Enlaces rápidos a redes sociales"
            >
              {SOCIAL_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                return (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.quickSocialLink}
                    style={{ "--channel-accent": channel.accent }}
                  >
                    {Icon && <Icon aria-hidden="true" />}
                    <span>{channel.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* APPS SHOWCASE */}
        <AppsShowcase showHeader={true} />

        {/* SOCIAL CHANNELS HUB */}
        <section
          id="canales"
          className={styles.channelsSection}
          aria-labelledby="canales-heading"
        >
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                <FaBroadcastTower aria-hidden="true" /> Comunidad M-IA Studios
              </span>
              <h2 id="canales-heading" className={styles.sectionTitle}>
                Sigue mis canales oficiales
              </h2>
              <p className={styles.sectionSubtitle}>
                Cada semana comparto avances de nuevas apps, demos reales de IA
                y el proceso completo de creación. Elige tu plataforma favorita.
              </p>
            </div>

            <div className={styles.channelsGrid}>
              {SOCIAL_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                return (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelCard}
                    style={{ "--channel-accent": channel.accent }}
                  >
                    <div className={styles.channelTop}>
                      <div className={styles.channelIcon} aria-hidden="true">
                        {Icon && <Icon />}
                      </div>
                      <span className={styles.channelBadge}>
                        {channel.badge}
                      </span>
                    </div>

                    <div className={styles.channelIdentity}>
                      <h3 className={styles.channelName}>{channel.name}</h3>
                      <span className={styles.channelHandle}>
                        {channel.handle}
                      </span>
                    </div>

                    <p className={styles.channelDesc}>{channel.description}</p>

                    <span className={styles.channelCta}>
                      <span>{channel.cta}</span>
                      <FaExternalLinkAlt aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* LATEST YOUTUBE VIDEOS */}
        <YouTubeFeed videos={youtubeVideos} />

        {/* CREATIVE LAB (Secondary Showcase: Gallery, Videos, Music) */}
        <section
          className={styles.labSection}
          aria-labelledby="lab-heading"
        >
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>
                <FaFlask aria-hidden="true" /> Laboratorio Creativo
              </span>
              <h2 id="lab-heading" className={styles.sectionTitle}>
                Explora mis experimentos con IA
              </h2>
              <p className={styles.sectionSubtitle}>
                Además de apps, exploro generación visual, video y música
                original con herramientas de Inteligencia Artificial.
              </p>
            </div>

            <div className={styles.labGrid}>
              {CREATIVE_LAB.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.labCard}
                >
                  <span className={styles.labBadge}>{item.badge}</span>
                  <h3 className={styles.labTitle}>{item.title}</h3>
                  <p className={styles.labDesc}>{item.description}</p>
                  <span className={styles.labLink}>
                    Explorar <FaArrowRight aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export async function getStaticProps() {
  const youtubeVideos = await getLatestYouTubeVideos(6);
  return {
    props: {
      youtubeVideos,
    },
    revalidate: 1800,
  };
}
