import "./Dividends.css";

export default function Dividends() {
  // Agenda de dividendos e rendimentos
  const agenda = [
    { ticker: "BBDC4", data: "15/02/2026", valor: "R$ 0,17", tipo: "JCP", categoria: "Ações Bancárias", status: "Previsto", rendimento: "1,2%" },
    { ticker: "MXRF11", data: "18/02/2026", valor: "R$ 0,10", tipo: "Rendimento (FII)", categoria: "FII", status: "Previsto", rendimento: "0,8%" },
    { ticker: "ITUB4", data: "20/02/2026", valor: "R$ 0,22", tipo: "Dividendo", categoria: "Ações Bancárias", status: "Previsto", rendimento: "1,5%" },
    { ticker: "PETR4", data: "25/02/2026", valor: "R$ 0,30", tipo: "Dividendo", categoria: "Ações de Energia", status: "Previsto", rendimento: "2,0%" },
    { ticker: "HGLG11", data: "28/02/2026", valor: "R$ 0,12", tipo: "Rendimento (FII)", categoria: "FII Logístico", status: "Previsto", rendimento: "1,1%" },
  ];

  return (
    <main className="dividends-container fade-in">
      <header className="dividends-header">
        <h1>Agenda de Dividendos e Rendimentos</h1>
        <p>Confira os próximos pagamentos e rendimentos estimados de seus ativos e fundos. Planeje seus investimentos de forma inteligente.</p>
      </header>

      <div className="table-wrapper">
        <table className="dividends-table">
          <thead>
            <tr>
              <th>Ativo (Ticker)</th>
              <th>Data Prevista</th>
              <th>Valor do Provento</th>
              <th>Tipo de Ativo</th>
              <th>Categoria</th>
              <th>Rentabilidade</th>
              <th>Status</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {agenda.map((item, index) => (
              <tr key={index} className={`row-${item.status.toLowerCase()}`}>
                <td><strong>{item.ticker}</strong></td>
                <td>{item.data}</td>
                <td className="value">{item.valor}</td>
                <td>{item.tipo}</td>
                <td>{item.categoria}</td>
                <td>{item.rendimento}</td>
                <td>{item.status}</td>
                <td>
                  <button className="btn-notify" title="Ative um lembrete para este pagamento">
                    Lembrete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
