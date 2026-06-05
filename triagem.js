console.log("🏥 SISTEMA DE TRIAGEM HOSPITALAR\n");

class TriagemHospitalar {
  constructor() {
    this.fila = [];
  }

  adicionarPaciente(nome, prioridade) {
    this.fila.push({ nome, prioridade });

    console.log(`➕ Paciente adicionado: ${nome} (${prioridade})`);
  }

  ordenarFila() {
    const prioridadePeso = {
      emergencia: 3,
      urgente: 2,
      normal: 1
    };

    this.fila.sort((a, b) => {
      return prioridadePeso[b.prioridade] - prioridadePeso[a.prioridade];
    });
  }

  exibirFila() {
    this.ordenarFila();

    console.log("\n📋 Fila de Atendimento:\n");

    this.fila.forEach((paciente, index) => {
      let emoji = "";

      if (paciente.prioridade === "emergencia") emoji = "🔴";
      if (paciente.prioridade === "urgente") emoji = "🟡";
      if (paciente.prioridade === "normal") emoji = "🟢";

      console.log(
        `${index + 1}. ${emoji} ${paciente.nome} - ${paciente.prioridade.toUpperCase()}`
      );
    });
  }
}

const triagem = new TriagemHospitalar();

triagem.adicionarPaciente("João", "normal");
triagem.adicionarPaciente("Maria", "emergencia");
triagem.adicionarPaciente("Carlos", "urgente");
triagem.adicionarPaciente("Ana", "normal");

triagem.exibirFila();