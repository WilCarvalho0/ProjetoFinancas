import { useState } from "react";
import { Link } from "react-router-dom";
import "./Crypto.css";

/* ======================
   DADOS MOCK PROFISSIONAIS
====================== */
const investmentsData: Record<string, any> = {
  /* ===== CRIPTOMOEDAS ===== */
  BTC: {
    name: "Bitcoin",
    price: "R$ 312.000",
    change: "+2.1%",
    type: "Criptomoeda",
  },
  ETH: {
    name: "Ethereum",
    price: "R$ 16.500",
    change: "+1.4%",
    type: "Criptomoeda",
  },
  SOL: {
    name: "Solana",
    price: "R$ 520",
    change: "-0.7%",
    type: "Criptomoeda",
  },
  DOGE: {
    name: "Dogecoin",
    price: "R$ 0,38",
    change: "+3.9%",
    type: "Criptomoeda",
  },
  ADA: {
    name: "Cardano",
    price: "R$ 2,45",
    change: "+1.2%",
    type: "Criptomoeda",
  },
  XRP: {
    name: "Ripple",
    price: "R$ 3,12",
    change: "-0.4%",
    type: "Criptomoeda",
  },

  /* ===== RENDA FIXA / BANCOS ===== */
  CDB: {
    name: "CDB Banco Inter",
    price: "110% do CDI",
    change: "Rentabilidade anual",
    type: "Renda Fixa",
  },
  LCI: {
    name: "LCI Itaú",
    price: "95% do CDI",
    change: "Isento de IR",
    type: "Renda Fixa",
  },
  LCA: {
    name: "LCA Bradesco",
    price: "96% do CDI",
    change: "Isento de IR",
    type: "Renda Fixa",
  },
  TESOURO: {
    name: "Tesouro Selic 2029",
    price: "SELIC + 0,12%",
    change: "Baixo risco",
    type: "Tesouro Direto",
  },
  FUNDOS: {
    name: "Fundo Multimercado XP",
    price: "12,4% a.a",
    change: "Risco Moderado",
    type: "Fundos",
  },
  POUPANCA: {
    name: "Poupança",
    price: "6,17% a.a",
    change: "Liquidez diária",
    type: "Renda Fixa",
  },
};

export default function Crypto() {
  const [search, setSearch] = useState("");

  const filteredInvestments = Object.keys(investmentsData)
    .filter((key) => {
      const item = investmentsData[key];
      return (
        key.toLowerCase().includes(search.toLowerCase()) ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.type.toLowerCase().includes(search.toLowerCase())
      );
    })
    .map((key) => ({ ticker: key, ...investmentsData[key] }));

  return (
    <div className="page">
      <h1>Mercado Financeiro</h1>
      <p>
        Acompanhe criptomoedas, renda fixa, fundos de investimento e produtos
        bancários em um único lugar.
      </p>

      {/* SEARCH */}
      <div className="search-area">
        <input
          placeholder="Buscar: BTC, CDB, Tesouro, Fundos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* GRID */}
      <div className="crypto-grid">
        {filteredInvestments.length > 0 ? (
          filteredInvestments.map((item) => (
            <div key={item.ticker} className="crypto-card">
              <h3>
                {item.name} ({item.ticker})
              </h3>

              <p>
                <strong>Categoria:</strong> {item.type}
              </p>

              <p>
                <strong>Valor:</strong> {item.price}
              </p>

              <p>
                <strong>Info:</strong> {item.change}
              </p>

              <Link
                to={`/crypto/${item.ticker}`}
                className="details-link"
              >
                Ver Detalhes
              </Link>
            </div>
          ))
        ) : (
          <p>Nenhum investimento encontrado.</p>
        )}
      </div>
    </div>
  );
}
