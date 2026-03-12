import { ArrowRight, MessageCircle } from "lucide-react";

export function CTAFinal() {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(135deg, #6C4CF1 0%, #4a31c5 100%)" }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "#B9A8FF" }}
      />
      <div
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#F6C945" }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center gap-6">
        {/* Badge */}
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-medium"
          style={{ background: "rgba(246,201,69,0.2)", color: "#F6C945" }}
        >
          Comece hoje mesmo
        </span>

        <h2 className="text-3xl lg:text-5xl font-bold text-white">
          Pronto para transformar suas redes sociais?
        </h2>

        <p className="text-lg text-white/70 max-w-xl leading-relaxed">
          Receba um plano estratégico personalizado para sua empresa crescer nas redes sociais.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href="#planos"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5"
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(8px)",
            }}
          >
            Ver planos
            <ArrowRight size={16} />
          </a>
          <a
            href="https://wa.me/5594991381675"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-sm font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5"
            style={{ background: "#F6C945", color: "#1A1A1A" }}
          >
            <MessageCircle size={16} />
            Falar no WhatsApp
          </a>
        </div>

        {/* Trust line */}
        <p className="text-xs text-white/40 mt-2">
          Sem compromisso · Atendimento personalizado · Resposta em até 1 hora
        </p>
      </div>
    </section>
  );
}
