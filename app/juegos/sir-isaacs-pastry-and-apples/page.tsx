import type { CSSProperties } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ExternalLink, Github } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ScrollScenes from "@/components/scroll/ScrollScenes";
import "./sir-isaacs.css";

const macondo = localFont({
  src: "./fonts/Macondo-Regular.ttf",
  variable: "--font-macondo",
  display: "swap",
});

const baskerville = localFont({
  src: [
    { path: "./fonts/LibreBaskerville-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/LibreBaskerville-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-baskerville",
  display: "swap",
});

const PAGE_PATH = "/juegos/sir-isaacs-pastry-and-apples";
const TITLE = "Sir Isaac's Pastry & Apples";
const PITCH =
  "Isaac Newton atiende una cafetería de pastelería. Una manzana le cayó en la cabeza y descubrió su pasión por la pastelería. Atiende a clientes históricos, elige una receta y atrapa los ingredientes que caen.";
const ITCH_URL = "https://shiara0312.itch.io/sir-isaacs-pastry-and-apples";
const REPO_URL = "https://github.com/The-glitch-girls/SandaGameJam2025";
const ART = "/games/sir-isaacs/story";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Sprite con dos tamaños (520 y 960 px de alto). */
function sprite(name: string) {
  return {
    src: `${ART}/${name}-960.webp`,
    srcSet: `${ART}/${name}-520.webp 453w, ${ART}/${name}-960.webp 835w`,
  };
}

function Backdrop({ name, alt = "", eager = false }: { name: string; alt?: string; eager?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`${ART}/${name}-800.avif 800w, ${ART}/${name}-1152.avif 1152w`} sizes="100vw" />
      <img
        src={`${ART}/${name}-1152.webp`}
        srcSet={`${ART}/${name}-800.webp 800w, ${ART}/${name}-1152.webp 1152w`}
        sizes="100vw"
        alt={alt}
        width={1152}
        height={648}
        className="si-cover"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

/** Dos expresiones del mismo personaje, alineadas, que se cruzan con el scroll. */
function TwoFaces({
  before,
  after,
  altBefore,
  altAfter,
  sizes,
  eager = false,
}: {
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
  sizes: string;
  eager?: boolean;
}) {
  const loading = eager ? "eager" : "lazy";
  return (
    <>
      <img {...sprite(before)} sizes={sizes} alt={altBefore} className="si-fit si-fit--before" loading={loading} decoding="async" />
      <img {...sprite(after)} sizes={sizes} alt={altAfter} className="si-fit si-fit--after" loading={loading} decoding="async" />
    </>
  );
}

function Apple() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 26c-6-8-24-10-33 4-10 16-3 42 10 54 8 7 15 7 23 3 8 4 15 4 23-3 13-12 20-38 10-54-9-14-27-12-33-4z" fill="#b8352a" stroke="#3b1a12" strokeWidth="3" />
      <path d="M30 36c-6 5-8 14-6 22" fill="none" stroke="#e8836f" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M50 27c0-8 2-14 7-19" fill="none" stroke="#4a2e1c" strokeWidth="4" strokeLinecap="round" />
      <path d="M55 15c8-8 20-8 26-3-7 7-17 8-26 3z" fill="#7d9a52" stroke="#2f3b1c" strokeWidth="2.5" />
    </svg>
  );
}

const cafeSteps = [
  {
    text: "Durante los siguientes minutos, llegarán mis mejores clientes para degustar de mis deliciosas preparaciones a base de mi fruta favorita, la manzana.",
    a: 0.3,
    b: 0.6,
  },
  {
    text: "Aquí la clave es la empatía: comprende la gravedad de sus emociones para descifrar qué postre o bebida servirá para calmar sus frustraciones.",
    a: 0.66,
  },
];

const customers = [
  {
    id: "ada",
    name: "Ada Lovelace",
    specialty: "Programación",
    mood: "Somnolienta",
    ratio: "830 / 960",
    line: "Los números y algoritmos flotan en mi cabeza… lástima que mis párpados también parecen flotar, apenas puedo mantenerme despierta.",
    enter: "ada_entering",
    face: "ada_sleepy",
  },
  {
    id: "grimhilde",
    name: "Reina Grimhilde",
    specialty: "Hechicería",
    mood: "Estresada",
    ratio: "733 / 960",
    line: "¡Díganme! Si ya no soy la más hermosa… ¿quién soy, quién? ¿Acaso seré tan frágil como una mordida en mi propia manzana?",
    enter: "grimhilde_entering",
    face: "grimhilde_stressed",
  },
  {
    id: "magritte",
    name: "René Magritte",
    specialty: "Arte",
    mood: "Triste",
    ratio: "525 / 960",
    line: "Me es difícil pintar rostros, porque veo las emociones que expresan y me acongojan… me contagian.",
    enter: "magritte_entering",
    face: "magritte_sad",
  },
  {
    id: "adan",
    name: "Adán",
    specialty: "Jardinería",
    mood: "Molesto",
    ratio: "848 / 960",
    line: "Tienen un jardín completo y aun así, todos me miran por esta maldita manzana…",
    enter: "adan_entering",
    face: "adan_annoyed",
  },
];

/* Ingredientes que caen. x en vw (centro), a = inicio, d = duración del recorrido. */
type Drop = { img: string; name: string; a: number; d: number; x0: number; x1: number; r: number; k?: number; dy?: number; kind: "in" | "miss" | "grav"; smHide?: boolean };
const drops: Drop[] = [
  { img: "ing-001", name: "Quinua", a: 0.02, d: 0.22, x0: 44, x1: 47, r: 160, kind: "in" },
  { img: "ing-101", name: "Cuchara", a: 0.08, d: 0.2, x0: 72, x1: 92, r: 420, k: 0.8, kind: "miss" },
  { img: "ing-002", name: "Manzana", a: 0.16, d: 0.22, x0: 66, x1: 53, r: -120, dy: -1, kind: "in" },
  { img: "ing-103", name: "Taza", a: 0.24, d: 0.2, x0: 44, x1: 27, r: -260, kind: "miss", smHide: true },
  { img: "ing-005", name: "Azúcar", a: 0.3, d: 0.22, x0: 56, x1: 49, r: 90, k: 0.9, dy: 1, kind: "in" },
  { img: "ing-104", name: "Llanta", a: 0.38, d: 0.2, x0: 82, x1: 96, r: 540, kind: "miss" },
  { img: "ing-003", name: "Canela", a: 0.44, d: 0.22, x0: 62, x1: 51, r: -200, dy: -2, kind: "in" },
  { img: "ing-106", name: "Prisma", a: 0.5, d: 0.18, x0: 40, x1: 29, r: 300, kind: "miss", smHide: true },
  { img: "ing-102", name: "Tenedor", a: 0.56, d: 0.2, x0: 88, x1: 75, r: -380, k: 0.85, kind: "miss", smHide: true },
  { img: "ing-202", name: "Manzana caída (gravitacional)", a: 0.64, d: 0.22, x0: 52, x1: 50, r: 200, k: 1.15, dy: -4, kind: "grav" },
];

const recipeIngredients = [
  { img: "ing-001", name: "Quinua" },
  { img: "ing-002", name: "Manzana" },
  { img: "ing-005", name: "Azúcar" },
  { img: "ing-003", name: "Canela" },
];

const slides = [
  { src: "/games/sir-isaacs/01-menu.webp", alt: "Menú principal de Sir Isaac's Pastry & Apples", feature: "Juega en español, inglés o francés." },
  { src: "/games/sir-isaacs/06-nivel-cliente.webp", alt: "Isaac Newton atiende a un cliente en la cafetería", feature: "Atiende a personajes históricos. Su estado de ánimo cambia los diálogos y las reacciones." },
  { src: "/games/sir-isaacs/08-menu-recetas.webp", alt: "Menú de recetas del juego", feature: "Lee el recetario y elige el postre que calma a cada cliente." },
  { src: "/games/sir-isaacs/10-minijuego.webp", alt: "Minijuego para atrapar los ingredientes que caen", feature: "Atrapa los ingredientes correctos en el bowl y esquiva lo que se cuela en la cocina." },
  { src: "/games/sir-isaacs/30-victoria.webp", alt: "Pantalla de victoria de Sir Isaac's Pastry & Apples", feature: "Cada receta correcta suma tiempo. La música acelera mientras se acaba el reloj." },
];

const team = [
  { name: "Selene Negrón", role: "Concept Art · Arte 2D", photo: "equipo-selene-negron", rot: "-3deg" },
  { name: "Ariadna Mestanza", role: "Concept Art · Arte 2D", photo: "equipo-ariadna-mestanza", rot: "2deg" },
  { name: "Melissa Huerta", role: "Desarrollo de juego", photo: "equipo-melissa-huerta", rot: "-1.5deg" },
  { name: "Shiara Arauzo", role: "Desarrollo de juego", photo: "equipo-shiara-arauzo", rot: "2.5deg" },
  { name: "Malu Munayco", role: "Desarrollo de juego", photo: "equipo-malu-munayco", rot: "-2deg" },
  { name: "Fabrizio Murguia", role: "Diseño técnico y de juego", photo: null, rot: "3deg" },
];

const roles = [
  { title: "Concept Art y Arte 2D", people: "Selene Negrón, Ariadna Mestanza" },
  { title: "Desarrollo de juego", people: "Melissa Huerta, Shiara Arauzo, Malu Munayco" },
  { title: "Diseño técnico y de juego", people: "Todo el equipo" },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://theglitchgirls.vercel.app"),
  title: `${TITLE} | The Glitch Girls`,
  description: PITCH,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: `${TITLE} | The Glitch Girls`,
    description: PITCH,
    url: PAGE_PATH,
    siteName: "The Glitch Girls",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/games/sir-isaacs/og.jpg",
        width: 1200,
        height: 630,
        alt: "Pantalla de título de Sir Isaac's Pastry & Apples con Isaac Newton guiñando un ojo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | The Glitch Girls`,
    description: PITCH,
    images: ["/games/sir-isaacs/og.jpg"],
  },
};

export default function SirIsaacsPage() {
  return (
    <div className={`si ${macondo.variable} ${baskerville.variable}`} data-si-root>
      <SiteNav active="Juegos" />
      <ScrollScenes />

      <main>
        {/* 1 · La manzana cae */}
        <section className="si-scene si-hero" data-scene aria-labelledby="si-title">
          <div className="si-sticky">
            <div className="si-layer si-bg" aria-hidden="true">
              <Backdrop name="cafe" eager />
            </div>
            <div className="si-shade si-shade--dark" aria-hidden="true" />
            <div className="si-shade si-shade--night" aria-hidden="true" />

            <div className="si-newton">
              <TwoFaces
                before="newton_sad"
                after="newton_happy"
                altBefore="Isaac Newton descansa con la mano en la frente"
                altAfter="Isaac Newton sonríe con las manos en la cintura después de su gran idea"
                sizes="(max-width: 767px) 60vw, 40vw"
                eager
              />
              <svg className="si-branch" viewBox="0 0 200 90" aria-hidden="true">
                <path d="M200 6C150 10 110 18 70 34c-14 6-24 12-34 20" fill="none" stroke="#4a2e1c" strokeWidth="7" strokeLinecap="round" />
                <path d="M120 22c-6-14 2-24 18-26-2 14-8 22-18 26zM92 30c-14-4-20-14-16-26 12 4 18 14 16 26zM60 42c4-14 16-20 28-16-4 12-14 18-28 16zM150 14c6-10 18-12 26-6-8 8-18 10-26 6z" fill="#6f8f4e" stroke="#2f3b1c" strokeWidth="2" />
                <path d="M124 52c0-8 0-14 0-26" fill="none" stroke="#4a2e1c" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="si-apple" aria-hidden="true">
                <div className="si-apple__bounce">
                  <Apple />
                </div>
              </div>
              <div className="si-bonk" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <path d="M50 2l9 26 27-10-14 24 26 8-26 9 14 24-27-10-9 25-9-25-27 10 14-24-26-9 26-8-14-24 27 10z" fill="#f3ead2" stroke="#3b2618" strokeWidth="2.5" />
                </svg>
                <span>¡Toc!</span>
              </div>
            </div>

            <div className="si-hero-copy">
              <div className="si-hero-intro">
                <p className="si-kicker">Sanda Game Jam 2025 · The Glitch Girls</p>
                <p className="si-quote mt-4 text-2xl md:text-4xl leading-snug">
                  Una tarde cualquiera, Isaac descansaba bajo un manzano…
                </p>
              </div>
              <div className="si-hero-title">
                <p className="si-kicker">¡Eureka! Pero de pastelería</p>
                <h1 id="si-title" className="mt-3">
                  Sir Isaac&apos;s Pastry <em>&amp;</em> Apples
                </h1>
                <p className="mt-5 text-base md:text-lg text-white/80 max-w-xl">{PITCH}</p>
              </div>
            </div>

            <div className="si-scroll-cue" aria-hidden="true">
              <span>Desliza</span>
              <i />
            </div>
          </div>
        </section>

        {/* 2 · La cafetería */}
        <section className="si-scene si-cafe" data-scene aria-labelledby="si-cafe-title">
          <div className="si-sticky">
            <div className="si-layer si-bg" aria-hidden="true">
              <Backdrop name="cafe" />
            </div>
            <div className="si-shade si-shade--warm" aria-hidden="true" />
            <img
              {...sprite("newton_cooking")}
              sizes="(max-width: 767px) 50vw, 40vw"
              alt="Isaac Newton mezcla una masa en su bowl de madera"
              className="si-cafe-newton object-contain object-bottom"
              loading="lazy"
              decoding="async"
            />
            <div className="si-counter" aria-hidden="true">
              <img src={`${ART}/mesa.webp`} alt="" loading="lazy" decoding="async" />
            </div>
            <img src={`${ART}/ing-003.webp`} alt="" aria-hidden="true" className="si-float si-float--a" loading="lazy" />
            <img src={`${ART}/ing-007.webp`} alt="" aria-hidden="true" className="si-float si-float--b" loading="lazy" />

            <div className="si-cafe-copy">
              <div className="si-step" style={{ "--a": -0.1, "--b": 0.24 } as Vars}>
                <p className="si-kicker">Capítulo 1</p>
                <h2 id="si-cafe-title" className="mt-2">Bienvenido a mi cafetería</h2>
                <p className="text-white/75">Te preguntarás qué hace Isaac Newton con un mandil y preparando pasteles.</p>
              </div>
              {cafeSteps.map((step) => (
                <div key={step.a} className="si-step si-card" style={{ "--a": step.a, "--b": step.b ?? 2 } as Vars}>
                  <p className="si-quote">“{step.text}”</p>
                  <cite>Isaac Newton, pastelero</cite>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · Clientes con historia */}
        <section className="si-scene si-customers" data-scene aria-labelledby="si-customers-title">
          <div className="si-sticky">
            <div className="si-layer si-bg" aria-hidden="true">
              <Backdrop name="cafe" />
            </div>
            <div className="si-shade si-shade--dim" aria-hidden="true" />

            <div className="si-customers-head">
              <p className="si-kicker">Capítulo 2</p>
              <h2 id="si-customers-title" className="mt-2">Clientes con historia</h2>
              <div className="si-dots" aria-hidden="true">
                {customers.map((c, j) => (
                  <span key={c.id} style={{ "--j": j } as Vars} />
                ))}
              </div>
            </div>

            {customers.map((c, i) => (
              <article
                key={c.id}
                className="si-customer"
                aria-label={`${c.name}, ${c.mood.toLowerCase()}`}
                style={{ "--i": i, "--exits": i === customers.length - 1 ? 0 : 1, "--ratio": c.ratio } as Vars}
              >
                <div className="si-customer__figure">
                  <TwoFaces
                    before={c.enter}
                    after={c.face}
                    altBefore={`${c.name} entra a la cafetería`}
                    altAfter={`${c.name} se ve ${c.mood.toLowerCase()}`}
                    sizes="(max-width: 767px) 50vw, 36vw"
                  />
                </div>
                <div className="si-customer__bubble">
                  <div className="si-paper">
                    <h3>{c.name}</h3>
                    <span className="si-mood">{c.mood} · {c.specialty}</span>
                    <p className="si-quote">“{c.line}”</p>
                  </div>
                </div>
              </article>
            ))}

            <div className="si-counter" aria-hidden="true">
              <img src={`${ART}/mesa.webp`} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 4 · La gravedad hace el resto */}
        <section className="si-scene si-gravity" data-scene aria-labelledby="si-gravity-title">
          <div className="si-sticky">
            <div className="si-stars" aria-hidden="true" />

            <div className="si-gravity-copy">
              <p className="si-kicker">Capítulo 3 · El minijuego</p>
              <h2 id="si-gravity-title" className="mt-2">La gravedad hace el resto</h2>
              <p>
                Atrapa los ingredientes de la receta en el bowl. Pero con cuidado: algunas cosas suelen colarse en la cocina…
              </p>
              <ul className="si-chips" aria-label="Ingredientes de la receta">
                {drops
                  .filter((d) => d.kind !== "miss")
                  .map((d) => (
                    <li
                      key={d.img}
                      className={`si-chip ${d.kind === "grav" ? "si-chip--grav" : ""}`}
                      style={{ "--at": d.a + d.d } as Vars}
                    >
                      <img src={`${ART}/${d.img}.webp`} alt="" loading="lazy" />
                      {d.kind === "grav" ? "+1 vida" : d.name}
                    </li>
                  ))}
              </ul>
            </div>

            <div className="si-bowl si-bowl--back" aria-hidden="true">
              <img src={`${ART}/bowl-back.webp`} alt="" loading="lazy" />
            </div>
            {drops.map((d) => (
              <div
                key={d.img}
                className={`si-drop si-drop--${d.kind === "miss" ? "miss" : "in"} ${d.kind === "grav" ? "si-drop--grav" : ""} ${d.smHide ? "si-drop--sm-hide" : ""}`}
                style={{ "--a": d.a, "--d": d.d, "--x0": d.x0, "--x1": d.x1, "--r": `${d.r}deg`, "--k": d.k ?? 1, "--dy": `${d.dy ?? 0}svh` } as Vars}
                aria-hidden="true"
              >
                <img src={`${ART}/${d.img}.webp`} alt="" loading="lazy" decoding="async" />
              </div>
            ))}
            <div className="si-bowl si-bowl--front" aria-hidden="true">
              <img src={`${ART}/bowl-front.webp`} alt="" loading="lazy" />
            </div>

            <p className="si-grav-msg" role="status">
              <img src={`${ART}/corazon.webp`} alt="" />
              <span>
                ¡Genial! Capturaste un ingrediente gravitacional. <strong>Ganaste una vida.</strong>
              </span>
            </p>
          </div>
        </section>

        {/* 5 · La receta */}
        <section className="si-scene si-recipe" data-scene aria-labelledby="si-recipe-title">
          <div className="si-sticky">
            <div className="si-layer si-bg" aria-hidden="true">
              <Backdrop name="cafe" />
            </div>
            <div className="si-shade si-shade--glow" aria-hidden="true" />

            <article className="si-recipe-card">
              <p className="si-kicker">Recetario · para clientes somnolientos</p>
              <h2 id="si-recipe-title">Quinua que cae</h2>
              <p className="si-quote">
                “Despierta neuronas y acaba con tu cansancio, un bocado y tu cabeza estará despejada para nuevas ideas.”
              </p>
              <ul className="si-recipe-ings" aria-label="Ingredientes">
                {recipeIngredients.map((ing) => (
                  <li key={ing.img}>
                    <img src={`${ART}/${ing.img}.webp`} alt="" loading="lazy" />
                    {ing.name}
                  </li>
                ))}
              </ul>
              <p className="si-benefit">
                <b>Beneficio:</b> devuelve energía extra, los vuelve más pacientes y los ayuda a descansar mejor.
              </p>
            </article>

            <div className="si-dish">
              <img
                src={`${ART}/recipe-001-correct.webp`}
                alt="La Quinua que cae, recién preparada, brillando sobre el mostrador"
                width={542}
                height={619}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="si-recipe-ada">
              <img {...sprite("ada_happy")} sizes="(max-width: 767px) 40vw, 30vw" alt="Ada Lovelace sonríe, ya despierta" className="si-fit" loading="lazy" decoding="async" />
            </div>

            <p className="si-feedback">
              <strong>¡Eso se ve delicioso!</strong>
              Preparaste la receta correctamente. <span>Ganaste 15 segundos.</span>
            </p>
          </div>
        </section>

        {/* 6 · Así se juega */}
        <section className="si-scene si-gallery" data-scene aria-labelledby="si-gallery-title">
          <div className="si-sticky">
            <div className="si-gallery-head">
              <div>
                <p className="si-kicker">Capturas del juego</p>
                <h2 id="si-gallery-title" className="mt-2">Así se juega</h2>
              </div>
              <div className="si-gallery-bar" aria-hidden="true">
                <i />
              </div>
            </div>
            <div className="si-track">
              {slides.map((s, i) => (
                <figure key={s.src} className="si-slide">
                  <div className="si-slide__frame">
                    <img src={s.src} alt={s.alt} width={1280} height={720} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <b aria-hidden="true">0{i + 1}</b>
                    <span>{s.feature}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · Créditos */}
        <section className="si-credits" aria-labelledby="si-credits-title">
          <p className="si-kicker text-center" style={{ color: "#5b3a1a" }}>Hecho con cariño por</p>
          <h2 id="si-credits-title" className="mt-2">The Glitch Girls</h2>
          <p>Desarrollado durante la Sanda Game Jam 2025, con Godot 4.5.</p>

          <ul className="si-polaroids">
            {team.map((m, i) => (
              <li key={m.name} className="si-polaroid" data-reveal style={{ "--rot": m.rot, "--delay": `${i * 90}ms` } as Vars}>
                {m.photo ? (
                  <img src={`${ART}/${m.photo}.webp`} alt={`Foto de ${m.name}`} width={360} height={360} loading="lazy" decoding="async" />
                ) : (
                  <div className="si-initials" aria-hidden="true">FM</div>
                )}
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </li>
            ))}
          </ul>

          <dl className="si-roles" data-reveal>
            {roles.map((r) => (
              <div key={r.title}>
                <dt>{r.title}</dt>
                <dd>{r.people}</dd>
              </div>
            ))}
          </dl>

          <p className="si-thanks" data-reveal>
            Música compuesta por{" "}
            <a href="https://soundcloud.com/adriangtrrz" target="_blank" rel="noopener noreferrer">@adriangtrrz</a>.
            Efectos de sonido de Pixabay (@freesound_community, @Soundhunterin) y de Freesound con licencia CC0
            (@u_viypcpsnud, @1Kaylin_Dickson, @Sadiquecat, @khenshom).
          </p>
        </section>

        {/* 8 · Llamado final */}
        <section className="si-scene si-cta" data-scene aria-labelledby="si-cta-title">
          <div className="si-sticky">
            <div className="si-cta-art" aria-hidden="true">
              <Backdrop name="splash" />
            </div>
            <div className="si-cta-copy">
              <div>
                <p className="si-kicker">Plataformas y estado</p>
                <h2 id="si-cta-title" className="mt-2">La cafetería abre pronto en Steam</h2>
                <p>
                  Ya puedes jugar la versión web en itch.io. La versión de Steam está en camino y todavía no tiene página de compra.
                </p>
                <div className="si-tags">
                  <span>Web</span>
                  <span>Próximamente en Steam</span>
                  <span>ES · EN · FR</span>
                  <span>Godot 4.5</span>
                </div>
              </div>
              <div className="si-actions">
                <button type="button" disabled aria-disabled="true" className="si-btn si-btn--steam">
                  Próximamente en Steam
                </button>
                <a href={ITCH_URL} target="_blank" rel="noopener noreferrer" className="si-btn si-btn--itch">
                  Jugar en itch.io
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="si-btn si-btn--ghost">
                  <Github className="w-5 h-5" aria-hidden="true" />
                  Código en GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
