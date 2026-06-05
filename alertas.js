console.log("🏥 SISTEMA DE ALERTAS HOSPITALARES\n");

class SistemaAlertas {
  constructor() {
    this.estoque = [
      { nome: "Dipirona", quantidade: 5, minimo: 10 },
      { nome: "Soro", quantidade: 15, minimo: 10 }
    ];

    this.pacientes = [
      { nome: "João", estado: "estavel" },
      { nome: "Maria", estado: "critico" }
    ];

    this.leitos = [
      { id: 1, status: "ocupado" },
      { id: 2, status: "ocupado" },
      { id: 3, status: "disponivel" }
    ];
  }

  verificarEstoque() {
    this.estoque.forEach(item => {
      if (item.quantidade <= item.minimo) {
        console.log(
          `🚨 ALERTA ESTOQUE: ${item.nome} abaixo do mínimo (${item.quantidade})`
        );
      }
    });
  }

  verificarPacientes() {
    this.pacientes.forEach(p => {
      if (p.estado === "critico") {
        console.log(
          `🚨 ALERTA PACIENTE CRÍTICO: ${p.nome}`
        );
      }
    });
  }

  verificarLeitos() {
    const disponiveis = this.leitos.filter(l => l.status === "disponivel").length;

    if (disponiveis === 0) {
      console.log("🚨 ALERTA: Nenhum leito disponível!");
    } else {
      console.log(`🛏️ Leitos disponíveis: ${disponiveis}`);
    }
  }

  executarSistema() {
    console.log("🔎 Iniciando verificação do sistema...\n");

    this.verificarEstoque();
    this.verificarPacientes();
    this.verificarLeitos();

    console.log("\n✅ Verificação finalizada");
  }
}

const sistema = new SistemaAlertas();

sistema.executarSistema();