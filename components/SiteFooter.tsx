import { Instagram, Linkedin, Github } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-black border-t border-white/10 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/company/109253587/admin/dashboard/"
              className="text-white/60 hover:text-white transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/The-glitch-girls"
              className="text-white/60 hover:text-white transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.instagram.com/theglitchgirls/"
              className="text-white/60 hover:text-white transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} The Glitch Girls. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
