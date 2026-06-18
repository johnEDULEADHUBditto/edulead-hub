import { Clock, MessageCircle, GraduationCap } from "lucide-react";
import LeadForm from "./LeadForm";

const guarantees = [
  {
    icon: Clock,
    title: "Respuesta en menos de 24 horas",
    description:
      "Un especialista te contactará por WhatsApp y email con toda la información.",
  },
  {
    icon: MessageCircle,
    title: "Todo en español",
    description:
      "Sin barreras de idioma. Toda la comunicación y los programas son en español.",
  },
  {
    icon: GraduationCap,
    title: "Orientación personalizada",
    description:
      "Te guiamos según tu especialidad, tu país y tu situación personal.",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contacto"
      className="py-24 bg-gradient-to-br from-brand-900 via-brand-800 to-dental-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="text-white">
            <span className="inline-block bg-white/10 text-white/80 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Da el primer paso
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
              Quiero información sobre
              <br />
              <span className="text-brand-300">especializaciones en Brasil</span>
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              Completa el formulario y un especialista de EDULEAD HUB te
              contactará en menos de 24 horas con toda la información del
              programa que te interesa.
            </p>

            {/* Guarantees */}
            <div className="space-y-5">
              {guarantees.map((g) => {
                const Icon = g.icon;
                return (
                  <div key={g.title} className="flex items-start gap-4">
                    <div className="bg-white/10 rounded-lg p-2.5 flex-shrink-0">
                      <Icon size={20} className="text-brand-300" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{g.title}</p>
                      <p className="text-white/70 text-sm">{g.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — form card */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl shadow-black/30">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Quiero información sobre especializaciones
            </h3>
            <p className="text-gray-500 text-sm mb-6">
              Un especialista de EDULEAD HUB te contactará en menos de 24 horas.
            </p>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
