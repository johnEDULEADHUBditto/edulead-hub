import { Zap, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <span className="bg-brand-600 text-white rounded-lg p-1.5">
                <Zap size={18} />
              </span>
              EDULEAD <span className="text-brand-400">HUB</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-4">
              Conectamos odontólogos de LATAM con los mejores programas de
              especialización en Brasil.
            </p>
            <a
              href="mailto:contacto@eduleadhub.com"
              className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"
            >
              <Mail size={15} />
              contacto@eduleadhub.com
            </a>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Programas</p>
            <ul className="space-y-2.5 text-sm">
              {[
                "Arco Oral Funcional",
                "Implantología",
                "Ortodoncia",
                "Dentística",
                "Endodoncia",
              ].map((l) => (
                <li key={l}>
                  <a href="#programas" className="hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-4">Información</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "¿Por qué Brasil?", href: "#por-que-brasil" },
                { label: "Cómo funciona", href: "#como-funciona" },
                { label: "Preguntas frecuentes", href: "#faq" },
                { label: "Política de privacidad", href: "#" },
                { label: "Términos de uso", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 EDULEAD HUB. Todos los derechos reservados.</p>
          <p>Especialización odontológica en Brasil para LATAM</p>
        </div>
      </div>
    </footer>
  );
}
