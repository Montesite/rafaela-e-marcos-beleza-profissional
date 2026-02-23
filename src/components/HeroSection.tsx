import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import heroBg1 from "@/assets/hero-bg-1.jpg";
import heroBg2 from "@/assets/hero-bg-2.jpg";
import FloatingParticles from "@/components/FloatingParticles";

const heroImages = [heroBg1, heroBg2];

const HeroSection = () => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {heroImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1500 ease-in-out ${
            index === currentImage ? "opacity-100 animate-slow-zoom" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${img})` }}
        >
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
      ))}

      <FloatingParticles count={15} color="hsla(38, 75%, 52%, 0.6)" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center py-20 sm:py-24 md:py-28 lg:py-32">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-shimmer mb-4 sm:mb-6 animate-fade-in-up leading-tight">
          Rafaela e Marcos Cosméticos
        </h1>
        <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-primary to-accent mx-auto mb-4 sm:mb-6 animate-fade-in-up" style={{ animationDelay: "0.15s" }} />
        <h2
          className="text-base sm:text-lg md:text-xl lg:text-2xl font-body font-light text-primary-foreground/90 max-w-3xl mx-auto mb-3 sm:mb-4 animate-fade-in-up leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          Exclusividade e qualidade que se transformam em excelentes resultados
        </h2>
        <p
          className="text-sm sm:text-base md:text-lg font-body text-primary-foreground/75 max-w-2xl mx-auto mb-2 sm:mb-3 animate-fade-in-up leading-relaxed"
          style={{ animationDelay: "0.35s" }}
        >
          Produtos profissionais de alta performance para cabeleireiros que buscam excelência e resultados impecáveis.
        </p>
        <p
          className="text-xs sm:text-sm md:text-base font-body font-semibold text-accent mb-8 sm:mb-10 animate-fade-in-up tracking-wide uppercase"
          style={{ animationDelay: "0.5s" }}
        >
          Exclusivo para profissionais da área da beleza
        </p>
        <div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <button
            onClick={() => navigate("/vitrine")}
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground font-body font-bold rounded-lg hover:bg-accent/90 hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg text-sm sm:text-base"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            Ver Vitrine
          </button>
          <a
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary-foreground/40 text-primary-foreground font-body font-bold rounded-lg hover:bg-primary-foreground/10 hover:scale-105 hover:border-primary-foreground/70 transition-all duration-300 text-sm sm:text-base glass-card"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
