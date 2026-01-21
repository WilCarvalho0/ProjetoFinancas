import { useEffect, useState } from "react";
import "./Alerts.css";

type Alert = {
  title: string;
  type: "positivo" | "negativo" | "neutro";
  description: string;
  date: string;
};

export default function Alerts() {
  const perfil = localStorage.getItem("investorProfile") || "Moderado";
  
  const storedAlerts: Alert[] = JSON.parse(
    localStorage.getItem("userAlerts") || "[]"
  );

  const [alerts, setAlerts] = useState<Alert[]>(storedAlerts);

  /* ======================
     ALERTAS DISPONÍVEIS
  ===================== */
  const availableAlerts: Record<
    string,
    { title: string; type: Alert["type"]; description: string }[]
  > = {
    Conservador: [
      { title: "Queda acima de 3%", type: "negativo", description: "Aviso quando o ativo cair mais de 3% em um dia." },
      { title: "Dividendo anunciado", type: "positivo", description: "Notificação de pagamento de dividendos." },
      { title: "Mudança de rating", type: "neutro", description: "Alteração no rating do ativo por agências especializadas." },
    ],
    Moderado: [
      { title: "Queda acima de 5%", type: "negativo", description: "Aviso quando o ativo cair mais de 5% em um dia." },
      { title: "Alta acima de 5%", type: "positivo", description: "Aviso quando o ativo subir mais de 5% em um dia." },
      { title: "Dividendos extraordinários", type: "positivo", description: "Pagamento de dividendos fora do calendário regular." },
    ],
    Arrojado: [
      { title: "Queda acima de 10%", type: "negativo", description: "Aviso quando o ativo cair mais de 10% em um dia." },
      { title: "Alta acima de 10%", type: "positivo", description: "Aviso quando o ativo subir mais de 10% em um dia." },
      { title: "Alta volatilidade", type: "neutro", description: "O ativo apresenta grande variação de preço recentemente." },
    ],
  };

  /* ======================
     ALERTAS AUTOMÁTICOS
  ===================== */
  useEffect(() => {
    const alertsToShow = availableAlerts[perfil];
    let i = 0;

    const interval = setInterval(() => {
      if (i >= alertsToShow.length) {
        clearInterval(interval);
        return;
      }

      const alert = alertsToShow[i];
      const newAlert: Alert = {
        title: alert.title,
        type: alert.type,
        description: alert.description,
        date: new Date().toLocaleTimeString("pt-BR"),
      };

      setAlerts((prev) => [newAlert, ...prev]);
      i++;
    }, 3000); // aparece a cada 3 segundos

    return () => clearInterval(interval);
  }, [perfil]);

  return (
    <div className="alerts-container">
      <header className="alerts-header fade-in">
        <h1>Alertas Inteligentes</h1>
        <p>Perfil do investidor: <strong>{perfil}</strong></p>
      </header>

      <section className="alerts-list fade-in">
        {alerts.length === 0 ? (
          <p className="empty">Nenhum alerta disponível no momento.</p>
        ) : (
          <ul>
            {alerts.map((alert, index) => (
              <li key={index} className={`alert-item ${alert.type} fade-in`}>
                <div className="alert-title">{alert.title}</div>
                <div className="alert-desc">{alert.description}</div>
                <div className="alert-date">{alert.date}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
