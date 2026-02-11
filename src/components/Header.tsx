import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#valores", label: "Valores" },
  { href: "#produtos", label: "Produtos" },
  { href: "#contato", label: "Contato" },
];


const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-background shadow-elegant`}>

      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="#inicio" onClick={(e) => handleClick(e, "#inicio")}>
          <img src={logo} alt="Rafaela e Marcos Cosméticos" className="h-20 md:h-16" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Menu principal">
          {navLinks.map((link) =>
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            className="text-sm font-body font-medium tracking-wide transition-colors text-foreground hover:text-primary">
              {link.label}
            </a>
          )}
          <a
            href="/vitrine"
            onClick={(e) => { e.preventDefault(); setMobileOpen(false); navigate("/vitrine"); }}
            className="inline-flex items-center justify-center px-5 py-2 bg-accent text-accent-foreground text-sm font-body font-bold rounded-lg hover:bg-accent/90 transition-all duration-300"
          >
            Vitrine
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu">

          <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen &&
      <nav className="md:hidden bg-background/98 backdrop-blur-md border-t border-border px-4 pb-6 pt-2" aria-label="Menu principal mobile">
          {navLinks.map((link) =>
        <a
          key={link.href}
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
          className="block py-3 text-foreground hover:text-primary font-medium transition-colors">
              {link.label}
            </a>
        )}
          <a
            href="/vitrine"
            onClick={(e) => { e.preventDefault(); setMobileOpen(false); navigate("/vitrine"); }}
            className="block py-3 text-accent font-bold transition-colors hover:text-accent/80"
          >
            🛍️ Vitrine
          </a>
        </nav>
      }
    </header>);

};

export default Header;