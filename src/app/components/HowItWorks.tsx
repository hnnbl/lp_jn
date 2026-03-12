import { MessageSquare, Lightbulb, Pencil, Send } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Reunião de alinhamento",
    desc: "Conversamos sobre seu negócio, público-alvo, objetivos e identidade visual.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Planejamento estratégico mensal",
    desc: "Criamos um calendário completo com os melhores conteúdos para o seu nicho.",
  },
  {
    number: "03",
    icon: Pencil,
    title: "Criação das artes",
    desc: "Desenvolvemos artes profissionais para feed, stories e reels com sua identidade.",
  },
  {
    number: "04",
    icon: Send,
    title: "Publicação e acompanhamento",
    desc: "Publicamos nos melhores horários e monitoramos os resultados continuamente.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-20 lg:py-28"
      style={{ background: "#F7F7F7" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: "#EDE9FF", color: "#6C4CF1" }}
          >
            Como funciona
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1A1A1A" }}>
            Um processo simples e eficiente
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            Do primeiro contato à publicação, cuidamos de tudo para você.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector line — desktop */}
          <div
            className="hidden lg:block absolute top-12 left-1/2 -translate-x-1/2 w-3/4 h-0.5"
            style={{ background: "linear-gradient(to right, #B9A8FF, #6C4CF1, #B9A8FF)" }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ number, icon: Icon, title, desc }, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4">
                {/* Circle */}
                <div
                  className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-md z-10"
                  style={{ background: "#fff", border: "2px solid #6C4CF1" }}
                >
                  <Icon size={28} style={{ color: "#6C4CF1" }} />
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "#6C4CF1" }}
                  >
                    {number.replace("0", "")}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-base mb-1.5" style={{ color: "#1A1A1A" }}>
                    {title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed max-w-xs mx-auto">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
