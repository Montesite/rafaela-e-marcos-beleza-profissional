import aboutImg from "@/assets/about-img.jpg";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-elegant">
              <img
                src={aboutImg}
                alt="Profissional em salão de beleza utilizando produtos Rafaela e Marcos Cosméticos"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-accent/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-primary/10 -z-10" />
          </div>

          <div>
            <span className="text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
              Quem somos
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Nossa história
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              A Rafaela e Marcos Cosméticos nasceu há 10 anos, a partir de um sonho e da vontade de fazer a diferença no mercado da beleza profissional.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Tudo começou com a atuação direta dentro dos salões, revendendo produtos de marcas renomadas e acompanhando de perto a rotina dos cabeleireiros. Essa vivência nos permitiu entender, na prática, as necessidades reais do profissional: qualidade, confiança, resultado e parceria.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Ao longo desses anos, construímos relacionamentos sólidos, baseados em respeito, credibilidade e compromisso. Mais do que fornecer produtos, sempre buscamos oferecer suporte, orientação e segurança para que cada profissional pudesse entregar o seu melhor trabalho.
            </p>
            <div className="flex items-center gap-8">
              <div>
                <p className="text-3xl font-heading font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground font-body">Anos de experiência</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-heading font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground font-body">Foco profissional</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
