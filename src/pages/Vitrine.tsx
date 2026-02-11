import Header from "@/components/Header";

const Vitrine = () => {
  return (
    <div className="h-screen overflow-hidden">
      <Header />
      <main className="pt-20" style={{ height: "calc(100vh - 63px)" }}>
        <iframe
          src="https://rafaelaemarcoscosmesticos.egestor.com.br/vitrine/"
          className="w-full border-none"
          style={{ height: "calc(100vh - 80px - 63px)" }}
          title="Demonstração de Vitrine"
        />
      </main>
    </div>
  );
};

export default Vitrine;
