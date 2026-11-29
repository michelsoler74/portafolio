import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { SITE_INFO, SOCIAL_CHANNELS } from "../lib/portfolio-data";
import styles from "../styles/About.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Sobre Mí | {SITE_INFO.brand} · {SITE_INFO.author}</title>
        <meta
          name="description"
          content="Conoce a Michel Soler, creador de M-IA Studios: más de 30 años en construcción unidos a la Inteligencia Artificial y el desarrollo de apps."
        />
      </Head>

      <main className={styles.main}>
        {/* Sección Hero */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.imageWrapper}>
              <Image
                src={SITE_INFO.avatar}
                alt={SITE_INFO.author}
                width={200}
                height={200}
                className={styles.profileImage}
                priority
              />
            </div>
            <h1 className={styles.title}>{SITE_INFO.fullName}</h1>
            <p className={styles.subtitle}>
              Fundador de {SITE_INFO.brand} · Construcción, IA y Desarrollo de Apps
            </p>
          </div>
        </section>

        {/* Contenido Principal */}
        <section className={styles.content}>
          <div className={styles.bio}>
            <h2>Sobre Mí</h2>
            <p>
              Soy un profesional de la construcción con más de 30 años de
              experiencia, nacido en Francia y residente en Ibiza, España. Mi
              pasión por la tecnología y la innovación me ha llevado a crear
              aplicaciones prácticas con Inteligencia Artificial bajo la marca{" "}
              <strong>{SITE_INFO.brand}</strong>.
            </p>
            <p>
              Completé un máster en IA en BigSchool Barcelona, y hoy combino mi
              experiencia real en obra con el desarrollo de software para crear
              herramientas útiles y compartir todo el proceso en mis canales.
            </p>
          </div>

          <div className={styles.education}>
            <h2>Experiencia y Formación</h2>
            <div className={styles.timelineGrid}>
              <div className={styles.timelineItem}>
                <span className={styles.year}>Actualidad</span>
                <h3>Construction Manager en Ibiza & Creador de M-IA Studios</h3>
                <p>
                  Gestión de proyectos de renovación y construcción residencial,
                  desarrollo de apps con IA y creación de contenido educativo.
                </p>
              </div>
              <div className={styles.timelineItem}>
                <span className={styles.year}>2023</span>
                <h3>Máster en Inteligencia Artificial</h3>
                <p>
                  BigSchool Barcelona — Especialización en aplicaciones prácticas
                  de Inteligencia Artificial.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.skills}>
            <h2>Habilidades</h2>
            <div className={styles.skillsGrid}>
              <div className={styles.skillCategory}>
                <h3>Construcción</h3>
                <ul>
                  <li>Gestión de proyectos</li>
                  <li>Renovaciones</li>
                  <li>Construcción residencial</li>
                  <li>Supervisión de obras</li>
                </ul>
              </div>
              <div className={styles.skillCategory}>
                <h3>Tecnología & IA</h3>
                <ul>
                  <li>Desarrollo de apps web con IA</li>
                  <li>Prompt Engineering</li>
                  <li>Automatización con n8n</li>
                  <li>Generación visual con ComfyUI</li>
                </ul>
              </div>
              <div className={styles.skillCategory}>
                <h3>Canales & Contenido</h3>
                <ul>
                  <li>Producción en YouTube (@M-IA-Studios)</li>
                  <li>Reels y Shorts en Instagram y TikTok</li>
                  <li>Demos de herramientas y tutoriales</li>
                  <li>Comunidad y divulgación de IA</li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.interests}>
            <h2>Apps y Proyectos Actuales</h2>
            <p>
              Actualmente desarrollo y publico aplicaciones prácticas como{" "}
              <strong>Control de Obras</strong> (gestión integral de obras,
              partes diarios, BIM 3D y Presupuestos IA),{" "}
              <strong>AI Architect</strong> (juego de Prompt Engineering),{" "}
              <strong>Partes de Obra App</strong> y <strong>Scooby</strong>{" "}
              (asistente educativo infantil).
            </p>
            <p style={{ marginTop: "1rem" }}>
              <Link href="/apps" className={styles.contactButton}>
                Explorar todas mis Apps →
              </Link>
            </p>
          </div>

          <div className={styles.contact}>
            <h2>Canales de {SITE_INFO.brand}</h2>
            <p>
              Si quieres probar mis herramientas, aprender sobre IA práctica o
              colaborar en un proyecto, sígueme en mis canales oficiales:
            </p>
            <div className={styles.socialLinks}>
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {channel.name}
                </a>
              ))}
              <Link href="/contact" className={styles.contactButton}>
                Contactar
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
