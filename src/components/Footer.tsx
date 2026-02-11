import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="flex justify-center md:justify-start">
            <img src={logo} alt="Rafaela e Marcos Cosméticos" className="h-16 brightness-0 invert" />
          </div>
          <div className="text-center">
            <p className="text-sm text-background/60 font-body">
              CNPJ: 20.778.094/0001-31
            </p>
            <p className="text-sm text-background/60 font-body mt-1">
              Rua Joaquim Batista de Oliveira, 126
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-background/60 font-body">
              © {new Date().getFullYear()} Rafaela e Marcos Cosméticos.
            </p>
            <p className="text-sm text-background/60 font-body mt-1">
              Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
