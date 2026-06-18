import { Trophy, Heart, MessageSquare } from "lucide-react";

const cards = [
  {
    icon: Trophy,
    title: "Calidad reconocida mundialmente",
    description:
      "Brasil forma a una parte importante de los odontólogos del mundo. La vanguardia de los procedimientos y técnicas más avanzadas está aquí.",
    color: "bg-yellow-50 text-yellow-600 border-yellow-100",
    iconBg: "bg-yellow-100",
  },
  {
    icon: Heart,
    title: "Compatible con tu vida",
    description:
      "Módulos presenciales cada 2 meses. El resto del tiempo sigues trabajando en tu consultorio y disfrutando de tu familia.",
    color: "bg-rose-50 text-rose-600 border-rose-100",
    iconBg: "bg-rose-100",
  },
  {
    icon: MessageSquare,
    title: "Todo en español",
    description:
      "Clases, materiales y soporte completamente en español. Sin barreras de idioma para que te concentres en aprender.",
    color: "bg-brand-50 text-brand-600 border-brand-100",
    iconBg: "bg-brand-100",
  },
];

export default function WhyBrazil() {
  return (
    <section id="por-que-brasil" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ¿Por qué Brasil?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            La referencia mundial en odontología
          </h2>
          <p className="text-lg text-gray-600">
            Brasil no es solo el destino más accesible para especializarte. Es
            el lugar donde se forman los mejores odontólogos del mundo.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`rounded-2xl p-8 border ${card.color} hover:shadow-lg transition-shadow`}
              >
                <div className={`inline-flex p-3 rounded-xl mb-5 ${card.iconBg}`}>
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
