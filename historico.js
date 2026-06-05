console.log("🏥 SISTEMA DE HISTÓRICO DE PACIENTES\n");

class SistemaHospitalar {
  constructor() {
    this.pacientes = [
      {
        id: 1,
        nome: "João Silva",
        idade: 35,
        historico: [
          {
            data: "2026-06-01",
            diagnostico: "Febre alta",
            medico: "Dr. Carlos"
          }
        ]
      }
    ];
  }

  adicionarAtendimento(pacienteId, data, diagnostico, medico) {
    const paciente = this.pacientes.find(p => p.id === pacienteId);

    if (!paciente) {
      console.log("❌ Paciente não encontrado");
      return;
    }

    paciente.historico.push({
      data,
      diagnostico,
      medico
    });

    console.log(`➕ Atendimento adicionado para ${paciente.nome}`);
  }

  exibirHistorico(pacienteId) {
    const paciente = this.pacientes.find(p => p.id === pacienteId);

    if (!paciente) {
      console.log("❌ Paciente não encontrado");
      return;
    }

    console.log(`\n📁 HISTÓRICO DO PACIENTE: ${paciente.nome}\n`);

    paciente.historico.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.data} | ${item.diagnostico} | ${item.medico}`
      );
    });
  }
}

const sistema = new SistemaHospitalar();

sistema.adicionarAtendimento(
  1,
  "2026-06-02",
  "Reavaliação clínica",
  "Dra. Ana"
);

sistema.adicionarAtendimento(
  1,
  "2026-06-03",
  "Alta médica",
  "Dr. Carlos"
);

sistema.exibirHistorico(1);