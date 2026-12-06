import Link from "next/link";

const items = [
  { href: "/", label: "Inicio" },
  { href: "/?section=games", label: "Juegos" },
  { href: "/?section=team", label: "Equipo" },
  { href: "/?section=contact", label: "Contacto" },
] as const;

interface SiteNavProps {
  active?: "Inicio" | "Juegos" | "Equipo" | "Contacto";
}

export default function SiteNav({ active }: SiteNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="The Glitch Girls Logo"
              className="w-8 h-8 object-contain"
            />

            <div className="flex flex-col hidden md:flex">
              <span className="text-white font-bold text-lg leading-none rubik-glitch-regular">
                The Glitch Girls
              </span>
              <span className="text-white/60 text-xs" style={{ maxWidth: "148px" }}>
                estudio independiente de videojuegos
              </span>
            </div>
          </Link>

          <ul className="flex items-center gap-8">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    active === item.label
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
