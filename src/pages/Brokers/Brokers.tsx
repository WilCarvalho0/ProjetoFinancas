import { useState } from "react";
import "./Brokers.css";

type Broker = {
  id: string;
  name: string;
  description: string;
  connected: boolean;
};

export default function Brokers() {
  const [brokers, setBrokers] = useState<Broker[]>([
    {
      id: "xp",
      name: "XP Investimentos",
      description: "Uma das maiores corretoras do Brasil, com ampla oferta de produtos.",
      connected: localStorage.getItem("xpConnected") === "true",
    },
    {
      id: "rico",
      name: "Rico",
      description: "Corretora digital com foco em investidores iniciantes.",
      connected: false,
    },
    {
      id: "clear",
      name: "Clear",
      description: "Plataforma com taxa zero para renda variável.",
      connected: false,
    },
  ]);

  const handleConnect = (id: string) => {
    setBrokers((prev) =>
      prev.map((broker) =>
        broker.id === id
          ? { ...broker, connected: true }
          : broker
      )
    );

    localStorage.setItem(`${id}Connected`, "true");
  };

  return (
    <main className="brokers-page">
      {/* HEADER */}
      <header className="brokers-header">
        <h1>Integração com Corretoras</h1>
        <p>
          Conecte suas corretoras para acompanhar investimentos, saldos,
          operações e relatórios em um único lugar.
        </p>
      </header>

      {/* BENEFÍCIOS */}
      <section className="brokers-benefits">
        <h2>Por que conectar sua corretora?</h2>
        <ul>
          <li>✔ Centralização dos seus investimentos</li>
          <li>✔ Análises automáticas de performance</li>
          <li>✔ Relatórios inteligentes</li>
          <li>✔ Recomendações personalizadas</li>
        </ul>
      </section>

      {/* LISTA DE CORRETORAS */}
      <section className="brokers-grid">
        {brokers.map((broker) => (
          <div key={broker.id} className="broker-card">
            <div className="broker-info">
              <h3>{broker.name}</h3>
              <p>{broker.description}</p>
            </div>

            {broker.connected ? (
              <span className="status-connected">
                Conectado ✔
              </span>
            ) : (
              <button
                className="btn-connect"
                onClick={() => handleConnect(broker.id)}
              >
                Conectar
              </button>
            )}
          </div>
        ))}
      </section>

      {/* AVISO */}
      <footer className="brokers-footer">
        <p>
          🔒 Suas informações são protegidas com criptografia e nunca
          compartilhadas sem autorização.
        </p>
      </footer>
    </main>
  );
}

