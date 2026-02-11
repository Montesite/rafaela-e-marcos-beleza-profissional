import { Target, Eye, Diamond, Handshake, BookOpen, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import valuesBg from "@/assets/values-bg.jpg";

const values = [
  { icon: Diamond, title: "Excelência sem negociação", desc: "Qualidade é o nosso padrão mínimo." },
  { icon: Target, title: "Resultado de verdade", desc: "Performance que o profissional sente na aplicação e vê no espelho." },
  { icon: Handshake, title: "Parceria estratégica", desc: "Crescemos junto com o salão." },
  { icon: BookOpen, title: "Autoridade técnica", desc: "Valorizamos conhecimento, estudo e evolução constante." },
  { icon: Eye, title: "Compromisso com o profissional", desc: "Respeitamos o seu nome, sua marca e sua reputação." },
  { icon: Sparkles, title: "Inovação constante", desc: "Tendência, tecnologia e atualização contínua." },
];

const ValuesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="valores" className="relative py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${valuesBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/85" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div ref={headerRef} className={`text-center mb-16 transition-all duration-800 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
            Nossos pilares
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Missão, visão e valores
          </h2>
          <p className="text-primary-foreground/75 font-body max-w-2xl mx-auto">
            Fortalecemos o profissional cabeleireiro com produtos de alta performance, tecnologia e segurança.
          </p>
        </div>

        {/* Mission & Vision */}
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-8 mb-16">
          <div className={`bg-background rounded-2xl p-8 shadow-elegant border border-border transition-all duration-700 hover:-translate-y-2 hover:shadow-xl ${cardsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Missão</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Impulsionar o sucesso do profissional cabeleireiro através de produtos de alta performance, tecnologia e segurança, contribuindo para resultados impecáveis e clientes mais satisfeitos.
            </p>
          </div>
          <div className={`bg-background rounded-2xl p-8 shadow-elegant border border-border transition-all duration-700 delay-200 hover:-translate-y-2 hover:shadow-xl ${cardsVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-4 transition-transform">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Visão</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Ser referência no mercado profissional de cosméticos capilares, reconhecida pela qualidade, credibilidade e parceria verdadeira com cabeleireiros que buscam crescimento e destaque no mercado.
            </p>
          </div>
        </div>

        {/* Values */}
        <div ref={valuesRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`bg-background rounded-xl p-6 border border-border hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 group ${valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: valuesVisible ? `${i * 100}ms` : "0ms" }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <v.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
