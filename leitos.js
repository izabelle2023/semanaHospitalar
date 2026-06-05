console.log("🏥 CONTROLE DE LEITOS HOSPITALARES\n");

class ControleLeitos {
  constructor() {
    this.leitos = [
      { id: 1, status: "ocupado", paciente: "João" },
      { id: 2, status: "disponivel", paciente: null },
      { id: 3, status: "ocupado", paciente: "Maria" },
      { id: 4, status: "disponivel", paciente: null },
      { id: 5, status: "disponivel", paciente: null }
    ];
  }

  ocuparLeito(id, paciente) {
    const leito = this.leitos.find(l => l.id === id);

    if (!leito || leito.status === "ocupado") {
      console.log(`❌ Leito ${id} não disponível`);
      return;
    }

    leito.status = "ocupado";
    leito.paciente = paciente;

    console.log(`🛏️ Leito ${id} ocupado por ${paciente}`);
  }

  liberarLeito(id) {
    const leito = this.leitos.find(l => l.id === id);

    if (!leito || leito.status === "disponivel") {
      console.log(`❌ Leito ${id} já está disponível`);
      return;
    }

    console.log(`🚪 Leito ${id} liberado (${leito.paciente})`);

    leito.status = "disponivel";
    leito.paciente = null;
  }

  statusGeral() {
    const ocupados = this.leitos.filter(l => l.status === "ocupado").length;
    const disponiveis = this.leitos.filter(l => l.status === "disponivel").length;

    console.log("\n📊 STATUS DOS LEITOS:");
    console.log(`Ocupados: ${ocupados}`);
    console.log(`Disponíveis: ${disponiveis}`);

    console.log("\n📋 DETALHES:");
    this.leitos.forEach(l => {
      console.log(
        `Leito ${l.id} - ${l.status.toUpperCase()} ${l.paciente ? `(${l.paciente})` : ""}`
      );
    });
  }
}

const sistema = new ControleLeitos();

// Simulações
sistema.ocuparLeito(2, "Carlos");
sistema.liberarLeito(3);

sistema.statusGeral();