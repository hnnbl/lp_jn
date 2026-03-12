import { Clock, TrendingDown, ImageOff, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Falta de tempo para cuidar das redes sociais",
    desc: "Você tenta manter as redes em dia, mas o dia a dia da empresa toma todo o seu tempo.",
  },
  {
    icon: TrendingDown,
    title: "Pouco engajamento nas publicações",
    desc: "Posts sem curtidas, comentários ou alcance. Seu conteúdo passa despercebido.",
  },
  {
    icon: ImageOff,
    title: "Dificuldade em criar conteúdo profissional",
    desc: "Sem design profissional, suas publicações não transmitem credibilidade.",
  },
  {
    icon: Users,
    title: "Poucos clientes vindos das redes sociais",
    desc: "As redes existem, mas não geram resultados reais para o seu negócio.",
  },
];

export function Problems() {
  return (
    <section className="py-20 lg:py-28" style={{ background: "#F7F7F7" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: "#EDE9FF", color: "#6C4CF1" }}
          >
            Identificamos o problema
          </span>
          <h2
            className="text-3xl lg:text-4xl font-bold"
            style={{ color: "#1A1A1A" }}
          >
            Sua empresa passa por isso?
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Muitas empresas enfrentam os mesmos desafios nas redes sociais. Você não está sozinho.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 flex flex-col gap-4 border transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{ borderColor: "rgba(108,76,241,0.08)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "#EDE9FF" }}
              >
                <Icon size={22} style={{ color: "#6C4CF1" }} />
              </div>
              <h3 className="font-semibold text-base" style={{ color: "#1A1A1A" }}>
                {title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
