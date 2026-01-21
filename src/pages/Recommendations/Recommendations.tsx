import { Link } from "react-router-dom";
import "./Recommendations.css";

export default function Recommendations() {
  const perfil = localStorage.getItem("investorProfile") || "Moderado";
  const isPremium = localStorage.getItem("isPremium") === "true";

  // Sugestões IA mais detalhadas
  const sugestoesIA = isPremium
    ? [
        {
          ticker: "WEGE3",
          setor: "Industrial",
          motivo: "Forte geração de caixa e histórico de dividendos crescentes.",
          confianca: "Alta",
          risco: "Baixo",
          retorno: "Estimativa 8-12% a.a.",
          tendencia: "Crescimento"
        },
        {
          ticker: "ITUB4",
          setor: "Bancos",
          motivo: "Setor bancário resiliente com projeção de altos proventos em 2026.",
          confianca: "Média-Alta",
          risco: "Moderado",
          retorno: "Estimativa 7-10% a.a.",
          tendencia: "Dividendos"
        },
        {
          ticker: "HGLG11",
          setor: "FII Logístico",
          motivo: "Vacância baixa e contratos atípicos seguros.",
          confianca: "Alta",
          risco: "Baixo",
          retorno: "Estimativa 6-9% a.a.",
          tendencia: "Renda Fixa"
        },
        {
          ticker: "NVDA",
          setor: "Tecnologia/IA",
          motivo: "Crescimento acelerado em IA e semicondutores.",
          confianca: "Alta",
          risco: "Alto",
          retorno: "Estimativa 15-20% a.a.",
          tendencia: "Alta Crescimento"
        }
      ]
    : [
        {
          ticker: "ITUB4",
          setor: "Bancos",
          motivo: `Opção segura e consistente para perfil ${perfil}.`,
          confianca: "Média",
          risco: "Moderado",
          retorno: "Estimativa 7-9% a.a.",
          tendencia: "Dividendos"
        },
        {
          ticker: "BBAS3",
          setor: "Bancos",
          motivo: "Dividendos atrativos e baixo risco relativo.",
          confianca: "Média",
          risco: "Baixo",
          retorno: "Estimativa 6-8% a.a.",
          tendencia: "Dividendos"
        }
      ];

  return (
    <main className="recom-container">
      <header className="recom-header">
        <div className="ia-badge">{isPremium ? "IA Finanças Pro 🌟" : "IA Básico"}</div>
        <h1>Recomendações Personalizadas</h1>
        <p>Análise baseada no seu perfil de investidor e metas financeiras. Sempre considere consultar um assessor antes de investir.</p>
      </header>

      <section className="recom-grid">
        {sugestoesIA.map((item) => (
          <div key={item.ticker} className="recom-card">
            <div className="card-top">
              <span className="ticker-label">{item.ticker}</span>
              <span className={`confidence-tag ${item.confianca.toLowerCase()}`}>{item.confianca}</span>
            </div>
            <p className="sector-text"><strong>Setor:</strong> {item.setor}</p>
            <p className="reason-text"><strong>Por que investir?</strong> {item.motivo}</p>
            <div className="card-bottom">
              <span className={`risk-tag ${item.risco.toLowerCase()}`}>Risco: {item.risco}</span>
              <span className="return-tag">Retorno: {item.retorno}</span>
              <span className="trend-tag">{item.tendencia}</span>
            </div>
            <Link to={`/analysis/${item.ticker}`} className="btn-details">
              Ver Análise Completa
            </Link>
          </div>
        ))}
      </section>

      <div className="ia-disclaimer">
        <small>* As recomendações são geradas por algoritmos e não constituem oferta de compra. Consulte sempre um assessor financeiro.</small>
      </div>
    </main>
  );
}
