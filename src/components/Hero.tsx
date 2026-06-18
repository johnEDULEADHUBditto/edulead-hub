"use client";

import { ArrowRight, Users, Globe, Calendar, BookOpen } from "lucide-react";

const highlights = [
  { icon: Users, label: "Odontólogos de LATAM" },
  { icon: Globe, label: "Países conectados" },
  { icon: Calendar, label: "Módulos cada 2 meses" },
  { icon: BookOpen, label: "Clases en español" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-brand-900 via-brand-800 to-dental-dark flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-dental-teal/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
        <div className="max-w-3xl mx-auto text-center text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
            <span className="text-sm font-medium">
              Odontólogos de toda LATAM ya están especializándose
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Especialízate en Brasil
            <br />
            <span className="text-brand-300">
              sin abandonar tu consultorio
            </span>
            <br />
            ni tu familia
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto">
            Conectamos odontólogos de LATAM con los mejores programas de
            especialización en Brasil. En español, sin dejar de trabajar.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-800 font-bold px-8 py-4 rounded-xl hover:bg-brand-50 transition-colors text-base shadow-lg shadow-black/20"
            >
              Quiero especializarme
              <ArrowRight size={18} />
            </a>
            <a
              href="#programas"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-base"
            >
              Ver programas disponibles
            </a>
          </div>
        </div>

        {/* Bottom highlights bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-10">
          {highlights.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="bg-white/10 rounded-xl p-3">
                <Icon size={22} className="text-brand-300" />
              </div>
              <p className="text-white/80 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
