import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ana Paula Ferreira",
    role: "Proprietária – Boutique Ananda",
    photo:
      "https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMzMjk4Nzh8MA&ixlib=rb-4.1.0&q=80&w=200",
    rating: 5,
    text: "Desde que contratei o serviço, meu Instagram cresceu de forma orgânica e consistente. O engajamento triplicou em menos de dois meses. Recomendo demais!",
  },
  {
    name: "Carlos Eduardo Lima",
    role: "CEO – TechStart Consultoria",
    photo:
      "https://images.unsplash.com/photo-1543132220-e7fef0b974e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMGVudHJlcHJlbmV1ciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzI1NzI3OXww&ixlib=rb-4.1.0&q=80&w=200",
    rating: 5,
    text: "Profissionalismo incrível! O conteúdo ficou muito mais alinhado com a nossa identidade visual. Recebemos vários clientes novos que vieram pelo Instagram.",
  },
  {
    name: "Mariana Costa",
    role: "Diretora – Studio MC Estética",
    photo:
      "https://images.unsplash.com/photo-1753161618211-2b3d3166133a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwaGFwcHklMjBjdXN0b21lciUyMHJldmlld3xlbnwxfHx8fDE3NzMzNDcyMzF8MA&ixlib=rb-4.1.0&q=80&w=200",
    rating: 5,
    text: "Nunca tive tempo para cuidar das redes sozinha. Com a gestão deles, posso me dedicar ao meu negócio enquanto o Instagram trabalha por mim. Perfeito!",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{ background: "#EDE9FF", color: "#6C4CF1" }}
          >
            Depoimentos
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1A1A1A" }}>
            O que nossos clientes dizem
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            Empresas reais com resultados reais. Veja o que nossos clientes falam sobre o nosso
            trabalho.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4 border transition-all hover:-translate-y-1 hover:shadow-md"
              style={{ background: "#FAFAFA", borderColor: "rgba(108,76,241,0.08)" }}
            >
              {/* Quote icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#EDE9FF" }}
              >
                <Quote size={18} style={{ color: "#6C4CF1" }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, si) => (
                  <Star key={si} size={14} fill="#F6C945" color="#F6C945" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-500 leading-relaxed flex-1">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(108,76,241,0.08)" }}>
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
