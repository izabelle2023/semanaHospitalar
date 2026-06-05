console.log("🏥 CONTROLE DE ESTOQUE HOSPITALAR\n");

class EstoqueHospitalar {
  constructor() {
    this.itens = [
      { nome: "Dipirona", quantidade: 20, minimo: 10 },
      { nome: "Soro Fisiológico", quantidade: 5, minimo: 10 },
      { nome: "Antibiótico", quantidade: 12, minimo: 10 }
    ];
  }

  verificarEstoque() {
    console.log("📦 Verificando níveis de estoque...\n");

    this.itens.forEach(item => {
      if (item.quantidade <= item.minimo) {
        console.log(
          `⚠️ ALERTA: ${item.nome} está com estoque baixo (${item.quantidade} unidades)`
        );
      } else {
        console.log(
          `✅ ${item.nome} está ok (${item.quantidade} unidades)`
        );
      }
    });
  }

  simularUso(nomeItem, quantidadeUsada) {
    const item = this.itens.find(i => i.nome === nomeItem);

    if (!item) return;

    item.quantidade -= quantidadeUsada;

    console.log(
      `\n🔻 ${quantidadeUsada} unidades de ${nomeItem} utilizadas`
    );
  }
}

const estoque = new EstoqueHospitalar();

// Simulação de uso
estoque.simularUso("Dipirona", 12);
estoque.simularUso("Soro Fisiológico", 1);

// Verificação automática
estoque.verificarEstoque();