import { ImageResponse } from "next/og"
import { PROFILE_PHOTO_DATA_URI } from "./og-photo"

/**
 * Image de partage (Open Graph / Twitter) générée à la volée.
 *
 * Rendu côté serveur en 1200×630 (le format attendu par les réseaux et par
 * `twitter:card = summary_large_image`). La carte reste aux couleurs de la
 * marque (orange #ff7a1a sur fond sombre) et affiche la photo de profil à
 * droite. Elle sert de visuel par défaut à toutes les pages qui n'en
 * définissent pas un propre.
 *
 * La photo est embarquée en data URI (voir lib/og-photo.ts) plutôt que lue sur
 * le disque au runtime : un fs.readFile sur un asset colocalisé n'est pas tracé
 * de façon fiable dans les fonctions serverless Vercel.
 */
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"
export const ogAlt =
  "Jean Prudent IDOHOU — Développeur Web, SEO & Automatisation au Bénin"

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          background: "#0f0f0f",
          position: "relative",
        }}
      >
        {/* Barre d'accent de marque */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 12,
            background: "#ff7a1a",
          }}
        />

        {/* Colonne texte */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 56px 72px 80px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 24,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#ff7a1a",
              fontWeight: 700,
            }}
          >
            Développeur Web · SEO · Automatisation
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                fontSize: 82,
                lineHeight: 1.02,
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: -2,
              }}
            >
              Jean Prudent IDOHOU
            </div>
            <div style={{ fontSize: 36, color: "#feae84", fontWeight: 500 }}>
              Sites web performants &amp; référencement local au Bénin
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 28,
              color: "#9e9e9e",
              fontWeight: 500,
            }}
          >
            jeanprudent — Cotonou, Bénin
          </div>
        </div>

        {/* Colonne photo (pleine hauteur, liseré de marque à gauche) */}
        <div
          style={{
            display: "flex",
            width: 470,
            height: "100%",
            borderLeft: "6px solid #ff7a1a",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE_PHOTO_DATA_URI}
            alt=""
            width={470}
            height={630}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...ogSize },
  )
}
