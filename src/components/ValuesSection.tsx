import { Target, Eye, Diamond, Handshake, BookOpen, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import FloatingParticles from "@/components/FloatingParticles";
import valuesBg from "@/assets/values-bg.jpg";

const values = [
  { icon: Diamond, title: "Excelência sem negociação", desc: "Qualidade é o nosso padrão mínimo." },
  { icon: Target, title: "Resultado de verdade", desc: "Performance que o profissional sente na aplicação e se alegra com a satisfação do seu cliente." },
  { icon: Handshake, title: "Parceria estratégica", desc: "Crescemos junto com o salão." },
  { icon: BookOpen, title: "Autoridade técnica", desc: "Valorizamos conhecimento, estudo e evolução constante." },
  { icon: Eye, title: "Compromisso com o profissional", desc: "Incentivamos e valorizamos o nome do profissional da beleza." },
  { icon: Sparkles, title: "Inovação constante", desc: "Tendência, tecnologia e atualização contínua." },
];

const ValuesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="valores" className="relative py-14 sm:py-16 md:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: `url(${valuesBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/85" />
      </div>

      <FloatingParticles count={12} color="hsla(0, 0%, 100%, 0.15)" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-12 md:mb-16 transition-all duration-800 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-xs sm:text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
            Nossos pilares
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-2 line-grow ${headerVisible ? "visible" : ""}`}>
            Missão, visão e valores
          </h2>
          <div className="mb-3 sm:mb-4" />
          <p className="text-sm sm:text-base text-primary-foreground/75 font-body max-w-2xl mx-auto">
            Fortalecemos o profissional cabeleireiro com produtos de alta performance, tecnologia e segurança.
          </p>
        </div>

        {/* Mission & Vision */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          <div className={`bg-background rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-elegant border border-border tilt-card transition-all duration-700 hover:shadow-xl ${cardsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 transition-transform">
              <Target className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">Missão</h3>
            <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed">
              Impulsionar o sucesso do profissional cabeleireiro através de produtos de alta performance, tecnologia e segurança, contribuindo para resultados impecáveis e clientes mais satisfeitos.
            </p>
          </div>
          <div className={`bg-background rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-elegant border border-border tilt-card transition-all duration-700 delay-200 hover:shadow-xl ${cardsVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-3 sm:mb-4 transition-transform">
              <Eye className="w-5 sm:w-6 h-5 sm:h-6 text-accent" />
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">Visão</h3>
            <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed">
              Ser referência no mercado do profissional da beleza, levando os melhores cosméticos capilares, equipamentos e acessórios, sendo reconhecidos pela qualidade e credibilidade e parcerias verdadeiras com os profissionais que buscam crescimento e destaque do mercado.
            </p>
          </div>
        </div>

        {/* Values */}
        <div ref={valuesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`bg-background rounded-xl p-4 sm:p-5 md:p-6 border border-border hover:shadow-elegant tilt-card transition-all duration-500 group animate-border-glow ${valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: valuesVisible ? `${i * 100}ms` : "0ms" }}
            >
              <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <v.icon className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground mb-1 sm:mb-2">{v.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-body">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
