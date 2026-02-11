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

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-background shadow-elegant">
      <div className="container mx-auto flex items-center justify-between py-2 sm:py-3 px-4">
        <a href="#inicio" onClick={(e) => handleClick(e, "#inicio")}>
          <img
            src={logo}
            alt="Rafaela e Marcos Cosméticos"
            className="h-14 sm:h-16 md:h-16 lg:h-20 transition-all duration-300"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-8" aria-label="Menu principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-xs xl:text-sm font-body font-medium tracking-wide transition-colors text-foreground hover:text-primary whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/vitrine"
            onClick={(e) => { e.preventDefault(); setMobileOpen(false); navigate("/vitrine"); }}
            className="inline-flex items-center justify-center px-4 xl:px-5 py-2 bg-accent text-accent-foreground text-xs xl:text-sm font-body font-bold rounded-lg hover:bg-accent/90 transition-all duration-300 whitespace-nowrap"
          >
            Vitrine
          </a>
        </nav>

        {/* Mobile/Tablet toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu"
        >
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile/Tablet nav */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="bg-background/98 backdrop-blur-md border-t border-border px-4 pb-6 pt-2" aria-label="Menu principal mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="block py-3 text-foreground hover:text-primary font-medium transition-colors text-base"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/vitrine"
            onClick={(e) => { e.preventDefault(); setMobileOpen(false); navigate("/vitrine"); }}
            className="block py-3 text-accent font-bold transition-colors hover:text-accent/80 text-base"
          >
            🛍️ Vitrine
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
