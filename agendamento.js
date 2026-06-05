console.log("🏥 SEMANA HOSPITALAR | CONTROLE DE AGENDAMENTOS");
console.log("=============================================\n");

class SistemaHospitalar {
  constructor() {
    this.consultas = [
      {
        medico: "Dr. Carlos",
        paciente: "Maria",
        horario: "09:00"
      }
    ];
  }

  agendarConsulta(medico, paciente, horario) {
    const conflito = this.consultas.find(
      consulta =>
        consulta.medico === medico &&
        consulta.horario === horario
    );

    if (conflito) {
      console.log(
        `❌ Horário ${horario} indisponível para ${medico}`
      );
      return;
    }

    this.consultas.push({
      medico,
      paciente,
      horario
    });

    console.log(
      `✅ Consulta agendada para ${paciente} com ${medico} às ${horario}`
    );
  }

  listarConsultas() {
    console.log("\n📋 Consultas cadastradas:");
    console.table(this.consultas);
  }
}

const sistema = new SistemaHospitalar();

sistema.agendarConsulta("Dr. Carlos", "João", "09:00"); // conflito
sistema.agendarConsulta("Dr. Carlos", "Ana", "10:00");  // ok

sistema.listarConsultas();