// @ts-nocheck
import { useEffect, useMemo, useState } from "react";
import "./Portifolio.css";

const STORAGE_KEY = "portfolio";

export default function Portifolio() {
  const perfil = localStorage.getItem("investorProfile") || "Moderado";

  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({ ticker: "", value: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];

      if (Array.isArray(parsed)) {
        setAssets(parsed);
      } else {
        setAssets([]);
      }
    } catch {
      setAssets([]);
    }
  }, []);

  const totalInvestido = useMemo(() => {
    return assets.reduce((sum, asset) => {
      const value = Number(asset.value);
      return sum + (Number.isFinite(value) ? value : 0);
    }, 0);
  }, [assets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAsset = () => {
    if (!form.ticker || !form.value) {
      setError("Preencha todos os campos.");
      return;
    }

    const numericValue = Number(form.value);
    if (!Number.isFinite(numericValue) || numericValue <= 0) {
      setError("O valor deve ser maior que zero.");
      return;
    }

    const newAsset = {
      id: Date.now(),
      ticker: form.ticker.toUpperCase(),
      value: numericValue,
    };

    const updated = [...assets, newAsset];
    setAssets(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setForm({ ticker: "", value: "" });
    setError("");
  };

  const handleRemove = (id) => {
    const updated = assets.filter((asset) => asset.id !== id);
    setAssets(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <h1>Meu Portfólio</h1>
        <p>
          Perfil do investidor: <strong>{perfil}</strong>
        </p>
      </header>

      <section className="portfolio-summary">
        <div className="summary-card">
          <span>Total Investido</span>
          <strong>R$ {totalInvestido.toFixed(2)}</strong>
        </div>

        <div className="summary-card">
          <span>Quantidade de Ativos</span>
          <strong>{assets.length}</strong>
        </div>
      </section>

      <section className="portfolio-form">
        <h2>Adicionar Ativo</h2>

        <div className="form-group">
          <input
            type="text"
            name="ticker"
            placeholder="Ticker (ex: PETR4)"
            value={form.ticker}
            onChange={handleChange}
          />

          <input
            type="number"
            name="value"
            placeholder="Valor investido"
            value={form.value}
            onChange={handleChange}
          />

          <button onClick={handleAddAsset}>Adicionar</button>
        </div>

        {error && <p className="error">{error}</p>}
      </section>

      <section className="portfolio-table-wrapper">
        <table className="portfolio-table">
          <thead>
            <tr>
              <th>Ticker</th>
              <th>Valor Investido (R$)</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {assets.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty">
                  Nenhum ativo adicionado ainda.
                </td>
              </tr>
            ) : (
              assets.map((asset) => (
                <tr key={asset.id}>
                  <td className="ticker">{asset.ticker}</td>
                  <td>R$ {asset.value.toFixed(2)}</td>
                  <td>
                    <button
                      className="remove"
                      onClick={() => handleRemove(asset.id)}
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}
