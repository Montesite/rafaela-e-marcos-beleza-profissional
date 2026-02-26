import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex justify-center sm:justify-start">
            <img src={logo} alt="Rafaela e Marcos Cosméticos" className="h-12 sm:h-14 md:h-16 brightness-0 invert" />
          </div>
          <div className="text-center sm:text-right">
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
