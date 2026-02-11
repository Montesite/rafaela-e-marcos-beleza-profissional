import { Mail, MapPin, Clock, Instagram } from "lucide-react";
import contactBg from "@/assets/contact-bg.jpg";

const ContactSection = () => {
  return (
    <section id="contato" className="relative py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/80" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-background rounded-2xl p-6 text-center shadow-elegant border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">Endereço</h3>
            <p className="text-sm text-muted-foreground font-body">
              Rua Joaquim Batista de Oliveira, 126
            </p>
          </div>

          <div className="bg-background rounded-2xl p-6 text-center shadow-elegant border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">E-mail</h3>
            <a href="mailto:rafaelamoura2810@hotmail.com" className="text-sm text-primary font-body hover:underline break-all">
              rafaelamoura2810@hotmail.com
            </a>
          </div>

          <div className="bg-background rounded-2xl p-6 text-center shadow-elegant border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">Horário</h3>
            <p className="text-sm text-muted-foreground font-body">
              Seg a Sex: 08h às 18h<br />
              Sábado: 08h às 18h
            </p>
          </div>

          <div className="bg-background rounded-2xl p-6 text-center shadow-elegant border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Instagram className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">Instagram</h3>
            <a
              href="https://instagram.com/rafaelaemarcoscosmeticos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary font-body hover:underline"
            >
              @rafaelaemarcoscosmeticos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
