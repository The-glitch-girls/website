import type { Metadata } from "next";
import { ExternalLink, Github } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

const PAGE_PATH = "/juegos/sir-isaacs-pastry-and-apples";
const TITLE = "Sir Isaac's Pastry & Apples";
const PITCH =
  "Isaac Newton atiende una cafetería de pastelería. Una manzana le cayó en la cabeza y descubrió su pasión por la pastelería. Atiende a clientes históricos, elige una receta y atrapa los ingredientes que caen.";

const ITCH_URL = "https://shiara0312.itch.io/sir-isaacs-pastry-and-apples";
const REPO_URL = "https://github.com/The-glitch-girls/SandaGameJam2025";

const gallery = [
  {
    src: "/games/sir-isaacs/01-menu.webp",
    alt: "Menú principal de Sir Isaac's Pastry & Apples",
  },
  {
    src: "/games/sir-isaacs/06-nivel-cliente.webp",
    alt: "Isaac Newton atiende a un cliente en la cafetería",
  },
  {
    src: "/games/sir-isaacs/08-menu-recetas.webp",
    alt: "Menú de recetas del juego",
  },
  {
    src: "/games/sir-isaacs/10-minijuego.webp",
    alt: "Minijuego para atrapar los ingredientes que caen",
  },
  {
    src: "/games/sir-isaacs/30-victoria.webp",
    alt: "Pantalla de victoria de Sir Isaac's Pastry & Apples",
  },
] as const;

const features = [
  "Atiende a personajes históricos: Ada Lovelace, René Magritte, la Reina Grimhilde y Adán.",
  "El estado de ánimo de cada cliente cambia los diálogos y las reacciones.",
  "Elige una receta según lo que pide quien llega a la cafetería.",
  "Minijuego de cocina: atrapa los ingredientes que caen y evita que se cuelen los que no van.",
  "Disponible en español, inglés y francés.",
];

const roles = [
  { title: "Concept Art", people: "Selene Negrón, Ariadna Mestanza" },
  { title: "Arte 2D", people: "Selene Negrón, Ariadna Mestanza" },
  { title: "Desarrollo de juego", people: "Melissa Huerta, Shiara Arauzo, Malu Munayco" },
  { title: "Diseño técnico", people: "Todo el equipo" },
  { title: "Diseño de juego", people: "Todo el equipo" },
];

const members = [
  "Selene Negrón",
  "Ariadna Mestanza",
  "Melissa Huerta",
  "Shiara Arauzo",
  "Malu Munayco",
  "Fabrizio Murguia",
];

export const metadata: Metadata = {
  metadataBase: new URL("https://theglitchgirls.vercel.app"),
  title: `${TITLE} | The Glitch Girls`,
  description: PITCH,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: `${TITLE} | The Glitch Girls`,
    description: PITCH,
    url: PAGE_PATH,
    siteName: "The Glitch Girls",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/games/sir-isaacs/og.webp",
        width: 1200,
        height: 630,
        alt: "Menú principal de Sir Isaac's Pastry & Apples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | The Glitch Girls`,
    description: PITCH,
    images: ["/games/sir-isaacs/og.webp"],
  },
};

export default function SirIsaacsPage() {
  const [featured, ...rest] = gallery;

  return (
    <div className="min-h-screen bg-black">
      <SiteNav active="Juegos" />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-purple-400 text-sm mb-4">
              Sanda Game Jam 2025 · The Glitch Girls
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {TITLE}
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-3xl mb-8">
              {PITCH}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="border border-white/30 text-white/80 text-sm px-3 py-1">
                Próximamente en Steam
              </span>
              <span className="border border-white/30 text-white/80 text-sm px-3 py-1">
                Web
              </span>
              <span className="border border-white/30 text-white/80 text-sm px-3 py-1">
                ES · EN · FR
              </span>
              <span className="border border-white/30 text-white/80 text-sm px-3 py-1">
                Godot 4.5
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center h-12 px-6 text-base font-semibold border border-white/30 text-white/50 cursor-not-allowed"
              >
                Próximamente en Steam
              </button>
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-6 text-base font-semibold bg-purple-300 hover:bg-purple-400 text-black transition-colors"
              >
                Jugar en itch.io
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
                Código en GitHub
              </a>
            </div>

            <section className="mb-20" aria-labelledby="galeria-heading">
              <h2 id="galeria-heading" className="text-3xl md:text-4xl font-bold text-white mb-8">
                Galería
              </h2>
              <div className="border border-white/30 overflow-hidden mb-4">
                <img
                  src={featured.src}
                  alt={featured.alt}
                  width={1280}
                  height={720}
                  className="w-full h-auto"
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {rest.map((shot) => (
                  <div key={shot.src} className="border border-white/30 overflow-hidden">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={1280}
                      height={720}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-20" aria-labelledby="caracteristicas-heading">
              <h2
                id="caracteristicas-heading"
                className="text-3xl md:text-4xl font-bold text-white mb-8"
              >
                Características
              </h2>
              <ul className="space-y-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="border border-white/30 p-5 text-white/70"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-20" aria-labelledby="creditos-heading">
              <h2 id="creditos-heading" className="text-3xl md:text-4xl font-bold text-white mb-8">
                Créditos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {roles.map((role) => (
                  <div key={role.title} className="border border-white/30 p-5">
                    <h3 className="text-white font-bold text-lg mb-2">{role.title}</h3>
                    <p className="text-white/70">{role.people}</p>
                  </div>
                ))}
              </div>
              <h3 className="text-white font-bold text-xl mb-3">Integrantes</h3>
              <p className="text-white/70 mb-8">{members.join(" · ")}</p>
              <h3 className="text-white font-bold text-xl mb-3">
                Agradecimientos especiales
              </h3>
              <p className="text-white/70">
                Música compuesta por{" "}
                <a
                  href="https://soundcloud.com/adriangtrrz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  @adriangtrrz
                </a>
                .
              </p>
            </section>

            <section aria-labelledby="plataformas-heading">
              <h2
                id="plataformas-heading"
                className="text-3xl md:text-4xl font-bold text-white mb-8"
              >
                Plataformas y estado
              </h2>
              <div className="border border-white/30 p-6 space-y-4 text-white/70">
                <p>
                  <span className="text-white font-semibold">Web:</span> se puede
                  jugar ahora mismo en{" "}
                  <a
                    href={ITCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    itch.io
                  </a>
                  .
                </p>
                <p>
                  <span className="text-white font-semibold">Steam:</span>{" "}
                  próximamente. Todavía no hay página de compra.
                </p>
                <p>
                  Desarrollado por The Glitch Girls durante la Sanda Game Jam
                  2025, con Godot 4.5.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
