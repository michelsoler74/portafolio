import React from "react";
import { FaYoutube, FaPlay, FaExternalLinkAlt } from "react-icons/fa";
import { YOUTUBE_CHANNEL_URL } from "../lib/youtube";
import styles from "../styles/YouTubeFeed.module.css";

function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export default function YouTubeFeed({ videos = [] }) {
  if (!videos || videos.length === 0) return null;

  return (
    <section
      id="youtube"
      className={styles.section}
      aria-labelledby="youtube-heading"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>
            <FaYoutube aria-hidden="true" /> Últimos videos · @M-IA-Studios
          </span>
          <h2 id="youtube-heading" className={styles.title}>
            Lo último en mi canal de YouTube
          </h2>
          <p className={styles.subtitle}>
            Actualizado automáticamente con las últimas novedades de
            Inteligencia Artificial, demos y análisis en{" "}
            <strong>M-IA Studios</strong>.
          </p>
        </div>

        <div className={styles.grid}>
          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.thumbWrapper}>
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className={styles.thumb}
                />
                <div className={styles.playOverlay} aria-hidden="true">
                  <span className={styles.playCircle}>
                    <FaPlay />
                  </span>
                </div>
                {video.published && (
                  <span className={styles.dateBadge}>
                    {formatDate(video.published)}
                  </span>
                )}
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.videoTitle}>{video.title}</h3>
                <span className={styles.watchLink}>
                  Ver en YouTube <FaExternalLinkAlt aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className={styles.footerCta}>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelBtn}
          >
            <FaYoutube aria-hidden="true" />
            <span>Ver todos los videos en @M-IA-Studios</span>
            <FaExternalLinkAlt aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
