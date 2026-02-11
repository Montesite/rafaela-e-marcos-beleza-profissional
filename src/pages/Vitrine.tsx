import { useEffect } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    const badge = document.getElementById("montesite-footer-badge");
    if (badge) badge.style.display = "none";
    return () => {
      if (badge) badge.style.display = "";
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden">
      <Header />
      <main className="pt-14 sm:pt-16 md:pt-[72px] lg:pt-20" style={{ height: "calc(100vh)" }}>
        <iframe
          src="https://rafaelaemarcoscosmesticos.egestor.com.br/vitrine/"
          className="w-full border-none"
          style={{ height: "calc(100vh - 56px)", }}
          title="Demonstração de Vitrine"
        />
      </main>
    </div>
  );
};

export default Vitrine;
