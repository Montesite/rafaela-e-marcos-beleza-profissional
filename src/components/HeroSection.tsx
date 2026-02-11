import { useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 animate-[scale-up_1.5s_ease-out_forwards]"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center py-32">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up">
          Rafaela e Marcos Cosméticos
        </h1>
        <h2 className="text-lg md:text-2xl font-body font-light text-primary-foreground/90 max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Exclusividade e qualidade que se transformam em excelentes resultados
        </h2>
        <p className="text-base md:text-lg font-body text-primary-foreground/75 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Produtos profissionais de alta performance para cabeleireiros que buscam excelência e resultados impecáveis.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => navigate("/vitrine")}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-body font-bold rounded-lg hover:bg-accent/90 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <ShoppingBag className="w-5 h-5" />
            Ver Vitrine
          </button>
          <a
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary-foreground/40 text-primary-foreground font-body font-bold rounded-lg hover:bg-primary-foreground/10 hover:scale-105 transition-all duration-300"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
