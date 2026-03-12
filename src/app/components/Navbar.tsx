import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Serviços", href: "#servicos" },
    { label: "Planos", href: "#planos" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Depoimentos", href: "#depoimentos" },
  ];

  return (
    <nav
      style={{ borderBottom: "1px solid rgba(108,76,241,0.08)" }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#6C4CF1" }}
            >
              <Zap size={16} color="white" fill="white" />
            </div>
            <span style={{ color: "#1A1A1A" }} className="font-semibold text-base">
              UP MKT<span style={{ color: "#6C4CF1" }}> Digital</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:opacity-70"
                style={{ color: "#1A1A1A" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/5594991381675"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-2 rounded-xl border transition-colors hover:opacity-80"
              style={{ borderColor: "#6C4CF1", color: "#6C4CF1" }}
            >
              WhatsApp
            </a>
            <a
              href="#planos"
              className="text-sm px-4 py-2 rounded-xl text-white transition-opacity hover:opacity-90"
              style={{ background: "#6C4CF1" }}
            >
              Solicitar proposta
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{ borderColor: "rgba(108,76,241,0.1)", background: "#fff" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm"
              style={{ color: "#1A1A1A" }}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planos"
            className="text-sm px-4 py-2.5 rounded-xl text-white text-center"
            style={{ background: "#6C4CF1" }}
            onClick={() => setIsOpen(false)}
          >
            Solicitar proposta
          </a>
        </div>
      )}
    </nav>
  );
}