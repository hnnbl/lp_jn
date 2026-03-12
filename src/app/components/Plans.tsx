import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Essencial",
    price: "R$ 400",
    period: "por mês",
    desc: "Para quem está começando",
    features: [
      "6 artes mensais",
      "Distribuição: Feed",
      "Planejamento básico de conteúdo",
      "Calendário de postagens",
    ],
    highlighted: false,
    cta: "Começar agora",
  },
  {
    name: "Intermediário",
    price: "R$ 500",
    period: "por mês",
    desc: "Para empresas em crescimento",
    features: [
      "8 artes mensais",
      "Distribuição: Feed",
      "Planejamento de conteúdo mensal",
      "Calendário de postagens",
    ],
    highlighted: false,
    cta: "Começar agora",
  },
  {
    name: "Profissional",
    price: "R$ 600",
    period: "por mês",
    desc: "O favorito dos nossos clientes",
    features: [
      "10 artes mensais",
      "Distribuição: Feed + Stories",
      "Planejamento estratégico mensal",
      "Calendário de conteúdo",
      "Organização visual do perfil",
    ],
    highlighted: true,
    cta: "Solicitar proposta",
  },
  {
    name: "Premium",
    price: "R$ 700",
    period: "por mês",
    desc: "Para marcas que querem dominar",
    features: [
      "15 artes mensais",
      "Distribuição: Feed + Stories",
      "Planejamento estratégico completo",
      "Calendário estratégico de publicações",
      "Gestão e acompanhamento das redes sociais",
    ],
    highlighted: false,
    cta: "Começar agora",
  },
];

export function Plans() {
  return (
    <section id="planos" className="py-20 lg:py-28" style={{ background: "#F7F7F7" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: "#EDE9FF", color: "#6C4CF1" }}
          >
            Planos e preços
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1A1A1A" }}>
            Escolha o plano ideal
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            Sem contratos longos, sem taxas escondidas. Cancele quando quiser.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl p-6 flex flex-col gap-5 transition-all hover:-translate-y-1"
              style={
                plan.highlighted
                  ? {
                      background: "#fff",
                      border: "2px solid #6C4CF1",
                      boxShadow: "0 8px 40px rgba(108,76,241,0.2)",
                    }
                  : {
                      background: "#fff",
                      border: "1px solid rgba(108,76,241,0.1)",
                    }
              }
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: "#6C4CF1" }}
                >
                  <Zap size={11} fill="white" />
                  Mais popular
                </div>
              )}

              {/* Plan info */}
              <div>
                <h3
                  className="font-bold text-base mb-1"
                  style={{ color: plan.highlighted ? "#6C4CF1" : "#1A1A1A" }}
                >
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-400">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold" style={{ color: "#1A1A1A" }}>
                  {plan.price}
                </span>
                <span className="text-sm text-gray-400">{plan.period}</span>
              </div>

              {/* Divider */}
              <div
                className="h-px w-full"
                style={{ background: "rgba(108,76,241,0.08)" }}
              />

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0"
                      style={{ background: "#EDE9FF" }}
                    >
                      <Check size={10} style={{ color: "#6C4CF1" }} strokeWidth={3} />
                    </div>
                    <span className="text-sm text-gray-500">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="https://wa.me/5594991381675"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full text-center px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5"
                style={
                  plan.highlighted
                    ? {
                        background: "#6C4CF1",
                        color: "#fff",
                        boxShadow: "0 4px 16px rgba(108,76,241,0.3)",
                      }
                    : {
                        background: "#EDE9FF",
                        color: "#6C4CF1",
                      }
                }
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          Todos os planos incluem suporte via WhatsApp. Sem fidelidade mínima.
        </p>
      </div>
    </section>
  );
}