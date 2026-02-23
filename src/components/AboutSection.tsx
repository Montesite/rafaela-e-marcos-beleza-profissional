import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import aboutImg1 from "@/assets/about-img-1.jpg";
import aboutImg2 from "@/assets/about-img-2.jpg";

const aboutImages = [aboutImg1, aboutImg2];

const AboutSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal();
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal({ threshold: 0.3 });
  const years = useCountUp(10, statsVisible, 1500, "+");
  const focus = useCountUp(100, statsVisible, 2000, "%");
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % aboutImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="sobre" className="py-14 sm:py-16 md:py-20 lg:py-28 bg-background">
      <div ref={sectionRef} className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-20 items-center">
          <div className={`relative transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-elegant group relative">
              {aboutImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Rafaela e Marcos - fundadores da Rafaela e Marcos Cosméticos"
                  className={`w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] object-cover transition-all duration-1000 ${
                    index === currentImage ? "opacity-100" : "opacity-0 absolute inset-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className={`hidden sm:block absolute -bottom-6 -right-6 w-24 md:w-32 h-24 md:h-32 rounded-2xl bg-accent/20 -z-10 ${isVisible ? "animate-float" : ""}`} />
            <div className={`hidden sm:block absolute -top-6 -left-6 w-16 md:w-24 h-16 md:h-24 rounded-full bg-primary/10 -z-10 ${isVisible ? "animate-float" : ""}`} style={{ animationDelay: "1s" }} />
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <span className="text-xs sm:text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
              Quem somos
            </span>
            <h2 className={`text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2 line-grow ${isVisible ? "visible" : ""}`}>
              Nossa história
            </h2>
            <div className="mb-4 sm:mb-6" />
            <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-3 sm:mb-4">
              A Rafaela e Marcos Cosméticos nasceu há 10 anos, a partir de um sonho e da vontade de fazer a diferença no mercado da beleza profissional.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-3 sm:mb-4">
              Tudo começou com a atuação direta dentro dos salões, revendendo produtos de marcas renomadas e acompanhando de perto a rotina dos cabeleireiros. Essa vivência nos permitiu entender, na prática, as necessidades reais do profissional: qualidade, confiança, resultado e parceria.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed mb-4 sm:mb-6">
              Ao longo desses anos, construímos relacionamentos sólidos, baseados em respeito, credibilidade e compromisso. Mais do que fornecer produtos, sempre buscamos oferecer suporte, orientação e segurança para que cada profissional pudesse entregar o seu melhor trabalho.
            </p>
            <div ref={statsRef} className="flex items-center gap-6 sm:gap-8">
              <div className={`transition-all duration-700 ${statsVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-gradient-gold">{years}</p>
                <p className="text-xs sm:text-sm text-muted-foreground font-body">Anos de experiência</p>
              </div>
              <div className="w-px h-10 sm:h-12 bg-gradient-to-b from-transparent via-border to-transparent" />
              <div className={`transition-all duration-700 delay-200 ${statsVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-gradient-gold">{focus}</p>
                <p className="text-xs sm:text-sm text-muted-foreground font-body">Foco profissional</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
