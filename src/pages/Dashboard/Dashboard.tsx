import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState("");

  const isPremium = localStorage.getItem("isPremium") === "true";

  /* ================= DADOS MOCK ================= */
  const acoesDestaque = [
    { ticker: "PETR4", preco: "R$ 38,50", variacao: "+1.2%" },
    { ticker: "MGLU3", preco: "R$ 2,15", variacao: "-0.5%" },
    { ticker: "VALE3", preco: "R$ 65,20", variacao: "+0.8%" },
    { ticker: "ITUB4", preco: "R$ 32,40", variacao: "+0.4%" },
  ];

  /* ================= PORTFÓLIO (SEGURO) ================= */
  const portfolio = useMemo(() => {
    try {
      const data = JSON.parse(localStorage.getItem("portfolio") || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }, []);

  /* ================= KPIs ================= */
  const totalInvestido = useMemo(() => {
    const total = portfolio.reduce(
      (sum, a) => sum + Number(a?.value || 0),
      0
    );

    return Number.isFinite(total) ? total : 0;
  }, [portfolio]);

  /* ================= HANDLERS ================= */
  const handleBusca = () => {
    if (!busca.trim()) {
      alert("Digite um ticker para buscar.");
      return;
    }
    navigate(`/results?q=${busca.toUpperCase()}`);
  };

  /* ================= UI ================= */
  return (
    <main className="dashboard-container">
      {/* HEADER */}
      <header className="dashboard-header">
        <h1>Dashboard Financeiro</h1>
        <p>
          Acompanhe seus investimentos, desempenho do portfólio e oportunidades
          do mercado em tempo real.
        </p>
      </header>

      {/* PREMIUM */}
      {isPremium && (
        <section className="cards-grid">
          <div className="asset-card">
            <h3>
              Usuário <span>Premium</span>
            </h3>
            <p>
              Acesso completo a análises avançadas, relatórios inteligentes e IA
              financeira.
            </p>
          </div>
        </section>
      )}

      {/* RESUMO FINANCEIRO */}
      <section className="cards-grid">
        <div className="asset-card">
          <h3>Total Investido</h3>
          <p className="price">R$ {totalInvestido.toFixed(2)}</p>
          <span className="status up">Performance acumulada</span>
        </div>

        <div className="asset-card">
          <h3>Ativos na Carteira</h3>
          <p className="price">{portfolio.length}</p>
          <span className="status">Diversificação atual</span>
        </div>

        <div className="asset-card">
          <h3>Perfil do Investidor</h3>
          <p className="price">
            {localStorage.getItem("investorProfile") ?? "Moderado"}
          </p>
          <span className="status">Baseado no seu comportamento</span>
        </div>
      </section>

      {/* ATIVOS EM DESTAQUE */}
      <section>
        <h2 style={{ marginBottom: "1.6rem" }}>Ativos em Destaque</h2>

        <div className="cards-grid">
          {acoesDestaque.map((ativo) => (
            <div key={ativo.ticker} className="asset-card">
              <h3>{ativo.ticker}</h3>

              <p className="price">{ativo.preco}</p>

              <span
                className={`status ${
                  ativo.variacao.startsWith("+") ? "up" : "down"
                }`}
              >
                {ativo.variacao}
              </span>

              <Link
                to={`/asset/${ativo.ticker}`}
                className="details-link"
              >
                Ver Detalhes
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="actions-section">
        <h2>Insights Inteligentes</h2>
        <p style={{ color: "#9ca3af", marginBottom: "1.6rem" }}>
          Baseado no seu perfil e comportamento recente.
        </p>

        <ul style={{ lineHeight: "1.8", paddingLeft: "1rem" }}>
          <li>Seu portfólio está bem diversificado.</li>
          <li>Ativos de energia tiveram alta nos últimos dias.</li>
          <li>Atenção à volatilidade do varejo.</li>
          {isPremium && <li>IA sugere rebalanceamento estratégico.</li>}
        </ul>
      </section>

      {/* AÇÕES RÁPIDAS */}
      <section className="actions-section">
        <h2>Ações Rápidas</h2>

        <div className="button-group">
          <input
            type="text"
            placeholder="Ex: PETR4"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="search-input"
          />

          <button className="btn-primary" onClick={handleBusca}>
            Buscar Ativo
          </button>

          <Link to="/alerts" className="btn-secondary">
            Configurar Alerta
          </Link>

          <Link to="/portifolio" className="btn-portfolio">
            Meu Portfólio
          </Link>
        </div>
      </section>
    </main>
  );
}
