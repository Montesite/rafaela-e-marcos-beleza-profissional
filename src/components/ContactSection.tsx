import { Mail, MapPin, Clock, Instagram } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import contactBg from "@/assets/contact-bg.jpg";

const contactCards = [
  {
    icon: MapPin,
    title: "Endereço",
    content: <p className="text-sm text-muted-foreground font-body">Rua Joaquim Batista de Oliveira, 126</p>,
  },
  {
    icon: Mail,
    title: "E-mail",
    content: (
      <a href="mailto:rafaelamoura2810@hotmail.com" className="text-sm text-primary font-body hover:underline break-all">
        rafaelamoura2810@hotmail.com
      </a>
    ),
  },
  {
    icon: Clock,
    title: "Horário",
    content: (
      <p className="text-sm text-muted-foreground font-body">
        Seg a Sex: 08h às 18h<br />
        Sábado: 08h às 18h
      </p>
    ),
  },
  {
    icon: Instagram,
    title: "Instagram",
    content: (
      <a
        href="https://instagram.com/rafaelaemarcoscosmeticos"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-primary font-body hover:underline"
      >
        @rafaelaemarcoscosmeticos
      </a>
    ),
  },
];

const ContactSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="contato" className="relative py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/80" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div ref={headerRef} className={`text-center mb-16 transition-all duration-800 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
            Fale conosco
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Entre em contato
          </h2>
          <p className="text-primary-foreground/75 font-body max-w-xl mx-auto">
            Estamos prontos para atender você e oferecer os melhores produtos para o seu salão.
          </p>
        </div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contactCards.map((card, i) => (
            <div
              key={card.title}
              className={`bg-background rounded-2xl p-6 text-center shadow-elegant border border-border hover:-translate-y-2 hover:shadow-xl transition-all duration-500 group ${cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: cardsVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <card.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{card.title}</h3>
              {card.content}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
