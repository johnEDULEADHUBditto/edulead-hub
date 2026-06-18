import { ClipboardList, UserCheck, Mail, GraduationCap } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Llenas el formulario",
    description:
      "Nos cuentas tu especialidad, tu país y el programa que te interesa. En menos de 24 horas te contactamos.",
    color: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
  },
  {
    icon: UserCheck,
    step: "02",
    title: "Te calificamos y orientamos",
    description:
      "Verificamos tu perfil y te conectamos con el programa ideal según tu especialidad de interés.",
    color: "bg-teal-50 text-teal-600",
    border: "border-teal-100",
  },
  {
    icon: Mail,
    step: "03",
    title: "Recibes información completa",
    description:
      "Te enviamos todos los detalles del programa, fechas, modalidad y proceso de matrícula por WhatsApp y email.",
    color: "bg-green-50 text-green-600",
    border: "border-green-100",
  },
  {
    icon: GraduationCap,
    step: "04",
    title: "Te matriculas y creces",
    description:
      "Empieza tu especialización en Brasil sin dejar tu consultorio. Viaja una semana cada 2 meses.",
    color: "bg-purple-50 text-purple-600",
    border: "border-purple-100",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Proceso simple
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Cuatro pasos para empezar
          </h2>
          <p className="text-lg text-gray-600">
            Desde que nos escribes hasta que recibes toda la información de tu programa,
            en menos de 24 horas.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className={`bg-white rounded-2xl p-6 border ${s.border} shadow-sm hover:shadow-md transition-shadow relative`}
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 border-t-2 border-dashed border-gray-200 z-10" />
                )}
                <div className={`inline-flex p-3 rounded-xl mb-4 ${s.color}`}>
                  <Icon size={24} />
                </div>
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                  Paso {s.step}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mt-1 mb-3">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-8 py-4 rounded-xl transition-colors text-base"
          >
            Quiero información →
          </a>
        </div>
      </div>
    </section>
  );
}
