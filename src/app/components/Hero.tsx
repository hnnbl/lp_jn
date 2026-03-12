import { ArrowRight, MessageCircle, Star } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1619462729211-c8fd019ceae3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwc29jaWFsJTIwbWVkaWElMjBpbnN0YWdyYW0lMjBmZWVkfGVufDF8fHx8MTc3MzM0NzIyOXww&ixlib=rb-4.1.0&q=80&w=1080";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #fafafa 0%, #f3f0ff 100%)" }}
    >
      {/* Background blobs */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "#6C4CF1" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#B9A8FF" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-start">
              <span
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ background: "#EDE9FF", color: "#6C4CF1" }}
              >
                <Star size={12} fill="#6C4CF1" />
                Mais de 50 empresas atendidas
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
              style={{ color: "#1A1A1A", lineHeight: "1.15" }}
            >
              Transforme suas redes sociais em uma{" "}
              <span
                className="relative inline-block"
                style={{ color: "#6C4CF1" }}
              >
                máquina de atrair
                <span
                  className="absolute left-0 bottom-1 w-full h-1 rounded-full opacity-30"
                  style={{ background: "#F6C945" }}
                />
              </span>{" "}
              clientes
            </h1>

            {/* Subtitle */}
            <p className="text-base lg:text-lg text-gray-500 max-w-lg leading-relaxed">
              Ajudamos empresas a crescer no Instagram e nas redes sociais com estratégia, conteúdo
              profissional e gestão completa.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-white font-medium transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                style={{ background: "#6C4CF1", boxShadow: "0 8px 32px rgba(108,76,241,0.35)" }}
              >
                Solicitar proposta
                <ArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/5594991381675"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-medium border-2 transition-all hover:opacity-80 hover:-translate-y-0.5"
                style={{ borderColor: "#6C4CF1", color: "#6C4CF1", background: "transparent" }}
              >
                <MessageCircle size={16} />
                Falar no WhatsApp
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1623594675959-02360202d4d6?w=80&q=80",
                  "https://images.unsplash.com/photo-1543132220-e7fef0b974e7?w=80&q=80",
                  "https://images.unsplash.com/photo-1753161618211-2b3d3166133a?w=80&q=80",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="cliente"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#F6C945" color="#F6C945" />
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-0.5">+50 clientes satisfeitos</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="flex-1 flex justify-center relative">
            <div
              className="relative w-full max-w-sm lg:max-w-md rounded-3xl overflow-hidden shadow-2xl"
              style={{ aspectRatio: "4/5" }}
            >
              <img
                src={HERO_IMG}
                alt="Smartphone com redes sociais"
                className="w-full h-full object-cover"
              />
              {/* Floating card */}
              <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 w-60 rounded-2xl p-3 backdrop-blur-md shadow-lg flex items-center gap-3"
                style={{ background: "rgba(255,255,255,0.92)" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "#EDE9FF" }}
                >
                  <Star size={18} fill="#6C4CF1" color="#6C4CF1" />
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#1A1A1A" }}>
                    Engajamento aumentou
                  </p>
                  <p className="text-xs text-gray-400">+240% em 30 dias</p>
                </div>
              </div>
            </div>

            {/* Decorative dot grid */}
            <div
              className="absolute -top-6 -right-6 w-32 h-32 opacity-30 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, #6C4CF1 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
