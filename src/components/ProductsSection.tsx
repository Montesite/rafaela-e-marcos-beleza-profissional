import { useNavigate } from "react-router-dom";
import productsImg from "@/assets/products-img.jpg";
import { Scissors, SprayCan, Palette, ShoppingBag, ExternalLink } from "lucide-react";

const categories = [
  {
    icon: SprayCan,
    title: "Produtos capilares",
    desc: "Shampoos, condicionadores, tratamentos, máscaras e finalizadores de alta performance para resultados profissionais.",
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

  return (
    <section id="produtos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
              O que oferecemos
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Nossos produtos
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              Trabalhamos com produtos físicos de beleza na área capilar, equipamentos e acessórios para salões de beleza e barbearias. Tudo selecionado com rigor para garantir a melhor performance.
            </p>
            <div className="space-y-6">
              {categories.map((cat) => (
                <div key={cat.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <cat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{cat.title}</h3>
                    <p className="text-sm text-muted-foreground font-body">{cat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-elegant">
              <img
                src={productsImg}
                alt="Linha de produtos profissionais Rafaela e Marcos Cosméticos"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-primary/10 -z-10" />
          </div>
        </div>

        {/* Vitrine Section */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="text-center mb-10">
            <span className="text-sm font-body font-bold tracking-widest text-accent uppercase mb-2 block">
              Confira online
            </span>
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Nossa Vitrine Virtual
            </h3>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Explore nosso catálogo completo de produtos diretamente pela nossa vitrine online. Veja preços, disponibilidade e faça seu pedido.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/vitrine")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-body font-bold rounded-lg hover:bg-accent/90 transition-all duration-300 shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              Acessar Vitrine
            </button>
            <a
              href="https://rafaelaemarcoscosmesticos.egestor.com.br/vitrine/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary/30 text-primary font-body font-bold rounded-lg hover:bg-primary/5 transition-all duration-300"
            >
              <ExternalLink className="w-5 h-5" />
              Abrir em nova aba
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
