export const YOUTUBE_CHANNEL_ID = "UCCbTj0AN7bUzBa_U0SbMCSQ";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@M-IA-Studios";

const FALLBACK_VIDEOS = [
  {
    id: "1YOL72TsBhk",
    title:
      "¡IA vs. Matemáticos! Dos pruebas revolucionarias resuelven la Hipótesis de Riemann",
    published: "2026-11-29",
    url: "https://www.youtube.com/watch?v=1YOL72TsBhk",
    thumbnail: "https://i.ytimg.com/vi/1YOL72TsBhk/hqdefault.jpg",
  },
  {
    id: "8ksm0xYZFvI",
    title:
      "Un tercio de la IA médica aprobada actualiza su algoritmo sin datos clínicos nuevos",
    published: "2026-11-29",
    url: "https://www.youtube.com/watch?v=8ksm0xYZFvI",
    thumbnail: "https://i.ytimg.com/vi/8ksm0xYZFvI/hqdefault.jpg",
  },
  {
    id: "0lB944NjgHo",
    title:
      "Alibaba entrena su IA Qwen con chips propios: ¿El fin de la dependencia extranjera?",
    published: "2026-11-28",
    url: "https://www.youtube.com/watch?v=0lB944NjgHo",
    thumbnail: "https://i.ytimg.com/vi/0lB944NjgHo/hqdefault.jpg",
  },
  {
    id: "F3YR-OGqZek",
    title:
      "Tencent lanza Hy4: el modelo de IA que procesa millones de tokens",
    published: "2026-11-28",
    url: "https://www.youtube.com/watch?v=F3YR-OGqZek",
    thumbnail: "https://i.ytimg.com/vi/F3YR-OGqZek/hqdefault.jpg",
  },
  {
    id: "lKoefLOaOeY",
    title:
      "OpenAI revoluciona la química medicinal: ¿Podrá acelerar nuevos fármacos en un 70%?",
    published: "2026-11-27",
    url: "https://www.youtube.com/watch?v=lKoefLOaOeY",
    thumbnail: "https://i.ytimg.com/vi/lKoefLOaOeY/hqdefault.jpg",
  },
  {
    id: "RatARNpYCeY",
    title:
      "500 millones para un robot generalista cuyas manos duran semanas",
    published: "2026-11-27",
    url: "https://www.youtube.com/watch?v=RatARNpYCeY",
    thumbnail: "https://i.ytimg.com/vi/RatARNpYCeY/hqdefault.jpg",
  },
];

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

export async function getLatestYouTubeVideos(limit = 6) {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    );
    if (!res.ok) return FALLBACK_VIDEOS.slice(0, limit);

    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];

    const videos = entries
      .slice(0, limit)
      .map((match) => {
        const block = match[1];
        const idMatch = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
        const titleMatch = block.match(/<title>([^<]+)<\/title>/);
        const pubMatch = block.match(/<published>([^<]+)<\/published>/);

        if (!idMatch) return null;
        const id = idMatch[1].trim();
        return {
          id,
          title: titleMatch ? decodeXmlEntities(titleMatch[1].trim()) : "Video en M-IA Studios",
          published: pubMatch ? pubMatch[1].slice(0, 10) : "",
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
      })
      .filter(Boolean);

    return videos.length > 0 ? videos : FALLBACK_VIDEOS.slice(0, limit);
  } catch (err) {
    console.error("Error fetching YouTube RSS feed:", err);
    return FALLBACK_VIDEOS.slice(0, limit);
  }
}
