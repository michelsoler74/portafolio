import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import styles from "../styles/Videos.module.css";

export default function Videos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const videoRef = useRef(null);

  const loadVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/cloudinary/videos");
      if (!response.ok) {
        throw new Error("Error al cargar los videos");
      }
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const handleRetry = () => {
    loadVideos();
  };

  const openVideoModal = (video) => {
    setSelectedVideo(video);
    setShowModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeVideoModal = () => {
    // Primero ocultamos el modal
    setShowModal(false);

    // Detenemos y limpiamos el video
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.src = ""; // Limpiamos la fuente del video
    }

    // Restauramos el scroll y limpiamos el video seleccionado
    document.body.style.overflow = "unset";

    // Esperamos un momento antes de limpiar el video seleccionado
    // para evitar parpadeos durante la transición
    setTimeout(() => {
      setSelectedVideo(null);
    }, 100);
  };

  // Manejar tecla Escape para cerrar el modal
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeVideoModal();
      }
    };

    if (showModal) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showModal]);

  // Manejar el clic en el fondo del modal
  const handleModalClick = (e) => {
    if (e.target.className === styles.modal) {
      closeVideoModal();
    }
  };

  // Manejar el clic en el botón de cerrar
  const handleCloseClick = (e) => {
    e.stopPropagation(); // Prevenir que el clic se propague
    closeVideoModal();
  };

  const formatVideoTitle = (rawTitle, index) => {
    const fallback = `Experimento IA #${index + 1}`;
    if (!rawTitle) return fallback;
    const cleaned = rawTitle
      .replace(/_[a-z0-9]{5,7}$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleaned || /^0\s+\d+/.test(cleaned)) return fallback;
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Videos | M-IA Studios · Michel Soler</title>
        <meta name="description" content="Galería de videos y experimentos IA de M-IA Studios" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Galería de Videos</h1>

        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Cargando videos...</p>
          </div>
        )}

        {error && (
          <div className={styles.error}>
            <p>Error: {error}</p>
            <button onClick={handleRetry} className={styles.retryButton}>
              Intentar de nuevo
            </button>
          </div>
        )}

        {!loading && !error && videos.length === 0 && (
          <div className={styles.empty}>
            <p>No hay videos disponibles</p>
          </div>
        )}

        {!loading && !error && videos.length > 0 && (
          <div className={styles.grid}>
            {videos.map((video, index) => {
              const displayTitle = formatVideoTitle(video.title, index);
              return (
              <div
                key={video.id}
                className={styles.videoCard}
                onClick={() => openVideoModal({ ...video, title: displayTitle })}
              >
                <div className={styles.thumbnailContainer}>
                  <img
                    src={video.thumbnail}
                    alt={displayTitle}
                    className={styles.thumbnail}
                  />
                  <div className={styles.playButton}>
                    <svg viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className={styles.videoTitle}>{displayTitle}</h3>
              </div>
              );
            })}
          </div>
        )}

        {selectedVideo && showModal && (
          <div className={styles.modal} onClick={handleModalClick}>
            <div className={styles.modalContent}>
              <button
                className={styles.closeButton}
                onClick={handleCloseClick}
                aria-label="Cerrar video"
              >
                ×
              </button>
              <video
                ref={videoRef}
                controls
                autoPlay
                className={styles.modalVideo}
                onClick={(e) => e.stopPropagation()}
              >
                <source
                  src={selectedVideo.url}
                  type={`video/${selectedVideo.format}`}
                />
                Tu navegador no soporta el elemento de video.
              </video>
              <h3 className={styles.modalTitle}>{selectedVideo.title}</h3>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
