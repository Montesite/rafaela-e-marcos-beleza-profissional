import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import productsImg from "@/assets/products-img.jpg";
import { Scissors, SprayCan, Palette, ShoppingBag, ExternalLink } from "lucide-react";

const categories = [
  {
    icon: SprayCan,
    title: "Produtos capilares",
    desc: "Produtos profissionais e tratamentos, S.O.S, reconstrutores, lavatório, coloração, produtos terapêuticos e linhas home care.",
  },
  {
    icon: Scissors,
    title: "Equipamentos para salão",
    desc: "Ferramentas e equipamentos profissionais para salões de beleza e barbearias.",
  },
  {
    icon: Palette,
    title: "Acessórios profissionais",
    desc: "Acessórios selecionados para complementar o trabalho do profissional no dia a dia.",
  },
];

const ProductsSection = () => {
  const navigate = useNavigate();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();
  const { ref: vitrineRef, isVisible: vitrineVisible } = useScrollReveal();

  return (
    <section id="produtos" className="py-14 sm:py-16 md:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-20 items-center">
          <div ref={contentRef}>
            <span className={`text-xs sm:text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block transition-all duration-700 ${contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              O que oferecemos
            </span>
            <h2 className={`text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2 transition-all duration-700 delay-100 line-grow ${contentVisible ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-6"}`}>
              Nossos produtos
            </h2>
            <div className="mb-4 sm:mb-6" />
            <p className={`text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-6 sm:mb-8 transition-all duration-700 delay-200 ${contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              Trabalhamos com produtos profissionais da área da beleza na área capilar, equipamentos e acessórios para salões de beleza e barbearias. Tudo selecionado com rigor para garantir a melhor performance.
            </p>
            <div className="space-y-4 sm:space-y-6">
              {categories.map((cat, i) => (
                <div
                  key={cat.title}
                  className={`flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-muted/50 transition-all duration-500 hover:translate-x-2 ${contentVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
                  style={{ transitionDelay: contentVisible ? `${300 + i * 150}ms` : "0ms" }}
                >
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                    <cat.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-heading font-semibold text-foreground mb-1">{cat.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground font-body">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={imgRef} className={`relative transition-all duration-1000 delay-200 ${imgVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
            <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-elegant group relative">
              <img
                src={productsImg}
                alt="Linha de produtos profissionais Rafaela e Marcos Cosméticos"
                className="w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className={`hidden sm:block absolute -bottom-6 -left-6 w-24 md:w-32 h-24 md:h-32 rounded-2xl bg-primary/10 -z-10 ${imgVisible ? "animate-float" : ""}`} />
          </div>
        </div>

        {/* Vitrine Section */}
        <div ref={vitrineRef} className={`mt-12 sm:mt-16 md:mt-20 pt-10 sm:pt-12 md:pt-16 transition-all duration-800 ${vitrineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Gradient divider instead of border */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-10 sm:mb-12 md:mb-16" />

          <div className="text-center mb-8 sm:mb-10">
            <span className="text-xs sm:text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
              Confira online
            </span>
            <h3 className={`text-xl sm:text-2xl md:text-3xl font-heading font-bold text-foreground mb-2 line-grow ${vitrineVisible ? "visible" : ""}`}>
              Nossa Vitrine Virtual
            </h3>
            <div className="mb-3 sm:mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground font-body max-w-2xl mx-auto">
              Explore nosso catálogo completo de produtos diretamente pela nossa vitrine online. Veja preços, disponibilidade e faça seu pedido.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => navigate("/vitrine")}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground font-body font-bold rounded-lg hover:bg-accent/90 hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg text-sm sm:text-base"
            >
              <ShoppingBag className="w-4 sm:w-5 h-4 sm:h-5" />
              Acessar Vitrine
            </button>
            <a
              href="https://rafaelaemarcoscosmesticos.egestor.com.br/vitrine/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary/30 text-primary font-body font-bold rounded-lg hover:bg-primary/5 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
            >
              <ExternalLink className="w-4 sm:w-5 h-4 sm:h-5" />
              Abrir em nova aba
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
