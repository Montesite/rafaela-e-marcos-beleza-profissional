import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center">
          <div className="flex justify-center sm:justify-start">
            <img src={logo} alt="Rafaela e Marcos Cosméticos" className="h-12 sm:h-14 md:h-16 brightness-0 invert" />
          </div>
          <div className="text-center">
            <p className="text-xs sm:text-sm text-background/60 font-body">
              CNPJ: 20.778.094/0001-31
            </p>
            <p className="text-xs sm:text-sm text-background/60 font-body mt-1">
              Rua Joaquim Batista de Oliveira, 126
            </p>
          </div>
          <div className="text-center sm:col-span-2 md:col-span-1 md:text-right">
            <p className="text-xs sm:text-sm text-background/60 font-body">
              © {new Date().getFullYear()} Rafaela e Marcos Cosméticos.
            </p>
            <p className="text-xs sm:text-sm text-background/60 font-body mt-1">
              Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
