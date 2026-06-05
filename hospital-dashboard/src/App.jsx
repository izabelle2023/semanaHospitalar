import "./App.css";

function PatientCard({
  nome,
  quarto,
  medico,
  convenio,
  status,
  prioridade,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{nome}</h3>
        <span className={`status ${status.toLowerCase()}`}>
          {status}
        </span>
      </div>

      <div className="card-body">
        <p><strong>Quarto:</strong> {quarto}</p>
        <p><strong>Médico:</strong> {medico}</p>
        <p><strong>Convênio:</strong> {convenio}</p>
        <p><strong>Prioridade:</strong> {prioridade}</p>
      </div>
    </div>
  );
}

export default function App() {
  const pacientes = [
    {
      nome: "Maria Silva",
      quarto: "101-A",
      medico: "Dr. Ricardo Alves",
      convenio: "Unimed",
      status: "Estável",
      prioridade: "Baixa",
    },
    {
      nome: "João Souza",
      quarto: "203-B",
      medico: "Dra. Juliana Costa",
      convenio: "Bradesco Saúde",
      status: "Observação",
      prioridade: "Média",
    },
    {
      nome: "Ana Costa",
      quarto: "305-C",
      medico: "Dr. Paulo Mendes",
      convenio: "SulAmérica",
      status: "Alta",
      prioridade: "Baixa",
    },
    {
      nome: "Carlos Lima",
      quarto: "UTI-07",
      medico: "Dr. Rafael Gomes",
      convenio: "Amil",
      status: "Crítico",
      prioridade: "Alta",
    },
    {
      nome: "Fernanda Rocha",
      quarto: "110-A",
      medico: "Dra. Camila Freitas",
      convenio: "Unimed",
      status: "Internado",
      prioridade: "Média",
    },
    {
      nome: "Pedro Martins",
      quarto: "220-B",
      medico: "Dr. Eduardo Santos",
      convenio: "Particular",
      status: "Estável",
      prioridade: "Baixa",
    },
  ];

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard Hospitalar</h1>
        <p>Gerenciamento de Pacientes Internados</p>
      </header>

      <div className="stats">
        <div className="stat-card">
          <h2>126</h2>
          <span>Pacientes</span>
        </div>

        <div className="stat-card">
          <h2>18</h2>
          <span>UTI</span>
        </div>

        <div className="stat-card">
          <h2>24</h2>
          <span>Altas Hoje</span>
        </div>

        <div className="stat-card">
          <h2>8</h2>
          <span>Emergências</span>
        </div>
      </div>

      <div className="grid">
        {pacientes.map((paciente, index) => (
          <PatientCard key={index} {...paciente} />
        ))}
      </div>
    </div>
  );
}