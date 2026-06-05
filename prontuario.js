console.log("🏥 SISTEMA DE PRONTUÁRIO HOSPITALAR\n");

class ProntuarioHospitalar {
  constructor() {
    this.pacientes = [];
  }

  // CREATE
  adicionarPaciente(nome, idade, diagnostico) {
    const paciente = {
      id: this.pacientes.length + 1,
      nome,
      idade,
      diagnostico
    };

    this.pacientes.push(paciente);

    console.log(`➕ Paciente cadastrado: ${nome}`);
  }

  // READ
  listarPacientes() {
    console.log("\n📋 LISTA DE PACIENTES:\n");
    console.table(this.pacientes);
  }

  // UPDATE
  atualizarPaciente(id, novosDados) {
    const paciente = this.pacientes.find(p => p.id === id);

    if (!paciente) {
      console.log("❌ Paciente não encontrado");
      return;
    }

    Object.assign(paciente, novosDados);

    console.log(`✏️ Paciente ID ${id} atualizado`);
  }

  // DELETE (simulado)
  removerPaciente(id) {
    const index = this.pacientes.findIndex(p => p.id === id);

    if (index === -1) {
      console.log("❌ Paciente não encontrado");
      return;
    }

    this.pacientes.splice(index, 1);

    console.log(`🗑️ Paciente ID ${id} removido`);
  }
}

const sistema = new ProntuarioHospitalar();

// CREATE
sistema.adicionarPaciente("João Silva", 35, "Febre alta");
sistema.adicionarPaciente("Maria Souza", 28, "Dor abdominal");

// READ
sistema.listarPacientes();

// UPDATE
sistema.atualizarPaciente(1, {
  diagnostico: "Febre alta + suspeita viral"
});

// DELETE
sistema.removerPaciente(2);

// READ final
sistema.listarPacientes();