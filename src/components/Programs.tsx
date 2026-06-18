import { ChevronRight, Clock, Zap } from "lucide-react";
import { miniResidencias, programs } from "@/utils/data";

export default function Programs() {
  return (
    <section id="programas" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Oferta académica
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Programas disponibles
          </h2>
          <p className="text-lg text-gray-600">
            Especializaciones dictadas en español, con instructores con experiencia
            en atender odontólogos internacionales.
          </p>
        </div>

        {/* ── Especialización en Brasil ── */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-brand-600 text-white text-sm font-bold px-4 py-2 rounded-full">
              <Clock size={15} />
              Especialización en Brasil — 18-24 meses
            </div>
            <div className="flex-1 h-px bg-brand-100" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {programs.map((program) => (
              <a
                key={program.id}
                href="#contacto"
                className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all flex items-start gap-4"
              >
                <div className="bg-brand-50 group-hover:bg-brand-100 rounded-xl p-3 flex-shrink-0 transition-colors">
                  <ChevronRight size={20} className="text-brand-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-brand-700 transition-colors">
                    {program.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── Mini Residencia en Brasil ── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 bg-amber-500 text-white text-sm font-bold px-4 py-2 rounded-full">
              <Zap size={15} />
              Mini Residencia en Brasil — 5 días intensivos
            </div>
            <div className="flex-1 h-px bg-amber-100" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {miniResidencias.map((item) => (
              <a
                key={item.id}
                href="#contacto"
                className="group bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all flex items-center gap-3"
              >
                <div className="bg-amber-50 group-hover:bg-amber-100 rounded-lg p-2 flex-shrink-0 transition-colors">
                  <Zap size={16} className="text-amber-500" />
                </div>
                <span className="font-semibold text-sm text-gray-800 group-hover:text-amber-700 transition-colors">
                  {item.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500">
          ¿No encuentras tu especialidad?{" "}
          <a href="#contacto" className="text-brand-600 font-semibold hover:underline">
            Consúltanos →
          </a>
        </p>
      </div>
    </section>
  );
}
