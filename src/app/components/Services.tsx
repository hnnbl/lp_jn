import { BarChart2, Palette, Calendar, Activity, Layers } from "lucide-react";

const services = [
  {
    icon: BarChart2,
    title: "Planejamento estratégico de conteúdo mensal",
    desc: "Criamos um calendário editorial completo alinhado aos objetivos da sua empresa.",
    color: "#6C4CF1",
    bg: "#EDE9FF",
  },
  {
    icon: Palette,
    title: "Criação de artes para feed e stories",
    desc: "Artes profissionais e visualmente atraentes que representam a identidade da sua marca.",
    color: "#6C4CF1",
    bg: "#EDE9FF",
  },
  {
    icon: Calendar,
    title: "Organização do calendário de publicações",
    desc: "Publicações organizadas e programadas para os melhores horários de engajamento.",
    color: "#F6C945",
    bg: "#FEF9E7",
  },
  {
    icon: Activity,
    title: "Gestão e acompanhamento das redes sociais",
    desc: "Monitoramento contínuo de métricas, comentários e interações com seu público.",
    color: "#6C4CF1",
    bg: "#EDE9FF",
  },
  {
    icon: Layers,
    title: "Adequação visual conforme identidade da marca",
    desc: "Todo o conteúdo criado segue o manual de identidade visual da sua empresa.",
    color: "#F6C945",
    bg: "#FEF9E7",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: "#EDE9FF", color: "#6C4CF1" }}
          >
            Nossos serviços
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1A1A1A" }}>
            O que fazemos pela sua empresa
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Uma solução completa para transformar sua presença digital em resultados reais.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, color, bg }, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4 border transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ background: "#FAFAFA", borderColor: "rgba(108,76,241,0.08)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <h3 className="font-semibold text-base mb-1.5" style={{ color: "#1A1A1A" }}>
                  {title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="rounded-2xl p-6 flex flex-col justify-between gap-4"
            style={{ background: "#6C4CF1" }}
          >
            <div>
              <h3 className="font-bold text-lg text-white mb-2">
                Tudo que sua empresa precisa em um só lugar
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Estratégia, conteúdo, gestão e resultados. Deixe as redes sociais conosco.
              </p>
            </div>
            <a
              href="#planos"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-medium text-sm transition-opacity hover:opacity-90"
              style={{ background: "#F6C945", color: "#1A1A1A" }}
            >
              Ver planos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
