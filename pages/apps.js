import React from "react";
import Head from "next/head";
import Link from "next/link";
import AppsShowcase from "../components/AppsShowcase";
import { SITE_INFO } from "../lib/portfolio-data";

export default function AppsPage() {
  return (
    <div style={{ background: "#0b1120", minHeight: "100dvh", paddingTop: "4.5rem" }}>
      <Head>
        <title>Apps | {SITE_INFO.brand} · {SITE_INFO.author}</title>
        <meta
          name="description"
          content="Explora y prueba las aplicaciones creadas por Michel Soler en M-IA Studios: AI Architect, Partes de Obra, Estimación de Presupuestos y más."
        />
      </Head>

      <main>
        <AppsShowcase showHeader={true} />

        <section
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 1.5rem 5rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(56, 189, 248, 0.25)",
              borderRadius: "16px",
              padding: "2rem",
            }}
          >
            <h2 style={{ color: "#f8fafc", marginBottom: "0.75rem" }}>
              ¿Tienes una idea para una app o automatización con IA?
            </h2>
            <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>
              Escríbeme o sígueme en los canales de {SITE_INFO.brand} para ver
              los próximos lanzamientos.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact"
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #38bdf8, #2563eb)",
                  color: "#06101f",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Proponer colaboración
              </Link>
              <Link
                href="/#canales"
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "10px",
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  color: "#e2e8f0",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Ver canales de redes
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
