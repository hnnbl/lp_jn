import { Zap, Phone, Mail, Instagram, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Serviços", href: "#servicos" },
    { label: "Planos", href: "#planos" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Depoimentos", href: "#depoimentos" },
  ];

  return (
    <footer style={{ background: "#1A1A1A" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "#6C4CF1" }}
              >
                <Zap size={16} color="white" fill="white" />
              </div>
              <span className="font-semibold text-base text-white">
                UP MKT<span style={{ color: "#B9A8FF" }}> Digital</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Transformamos redes sociais em canais de aquisição de clientes para empresas que
              querem crescer.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-1">
              {[
                {
                  href: "https://instagram.com/jntrofeus",
                  icon: Instagram,
                  label: "Instagram",
                },
                {
                  href: "https://facebook.com",
                  icon: Facebook,
                  label: "Facebook",
                },
                {
                  href: "https://linkedin.com",
                  icon: Linkedin,
                  label: "LinkedIn",
                },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:opacity-80"
                  style={{ background: "rgba(108,76,241,0.2)" }}
                  aria-label={label}
                >
                  <Icon size={16} style={{ color: "#B9A8FF" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Navegação</h4>
            <ul className="flex flex-col gap-2.5">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contato</h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/5594991381675"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(108,76,241,0.15)" }}
                >
                  <Phone size={15} style={{ color: "#B9A8FF" }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">WhatsApp</p>
                  <p className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    +55 94 99138-1675
                  </p>
                </div>
              </a>

              <a
                href="mailto:contato@jnmaker.com.br"
                className="flex items-center gap-3 group"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(108,76,241,0.15)" }}
                >
                  <Mail size={15} style={{ color: "#B9A8FF" }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm text-gray-300 group-hover:text-white transition-colors">
                    contato@jnmaker.com.br
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-xs text-gray-500">
            © {currentYear} UP MKT Digital. Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-600">
            Feito com ❤️ para empresas que querem crescer
          </p>
        </div>
      </div>
    </footer>
  );
}