import { useParams, Link } from "react-router-dom";

/* ======================
   DADOS COMPLETOS
====================== */
const investmentsData: Record<string, any> = {
  /* ===== CRIPTOMOEDAS ===== */
  BTC: {
    name: "Bitcoin",
    type: "Criptomoeda",
    price: "R$ 312.000",
    change: "+2.1%",
    description:
      "Bitcoin é a principal criptomoeda do mercado, utilizada como reserva de valor digital.",
    risk: "Alto",
  },
  ETH: {
    name: "Ethereum",
    type: "Criptomoeda",
    price: "R$ 16.500",
    change: "+1.4%",
    description:
      "Ethereum é uma blockchain focada em contratos inteligentes e aplicações descentralizadas.",
    risk: "Alto",
  },
  SOL: {
    name: "Solana",
    type: "Criptomoeda",
    price: "R$ 520",
    change: "-0.7%",
    description:
      "Solana é conhecida por sua alta velocidade e baixas taxas de transação.",
    risk: "Alto",
  },
  DOGE: {
    name: "Dogecoin",
    type: "Criptomoeda",
    price: "R$ 0,38",
    change: "+3.9%",
    description:
      "Dogecoin começou como meme, mas ganhou adoção real em pagamentos.",
    risk: "Alto",
  },

  /* ===== RENDA FIXA ===== */
  CDB: {
    name: "CDB Banco Inter",
    type: "Renda Fixa",
    price: "110% do CDI",
    change: "Rentabilidade anual",
    description:
      "Certificado de Depósito Bancário com garantia do FGC até R$ 250 mil.",
    risk: "Baixo",
  },
  LCI: {
    name: "LCI Itaú",
    type: "Renda Fixa",
    price: "95% do CDI",
    change: "Isento de IR",
    description:
      "Letra de Crédito Imobiliário, isenta de imposto de renda para pessoa física.",
    risk: "Baixo",
  },
  LCA: {
    name: "LCA Bradesco",
    type: "Renda Fixa",
    price: "96% do CDI",
    change: "Isento de IR",
    description:
      "Letra de Crédito do Agronegócio com isenção de IR.",
    risk: "Baixo",
  },

  /* ===== TESOURO ===== */
  TESOURO: {
    name: "Tesouro Selic 2029",
    type: "Tesouro Direto",
    price: "SELIC + 0,12%",
    change: "Liquidez diária",
    description:
      "Título público indicado para reserva de emergência.",
    risk: "Muito baixo",
  },

  /* ===== FUNDOS ===== */
  FUNDOS: {
    name: "Fundo Multimercado XP",
    type: "Fundos de Investimento",
    price: "12,4% a.a",
    change: "Risco Moderado",
    description:
      "Fundo que investe em diferentes classes de ativos.",
    risk: "Médio",
  },
};

/* ======================
   COMPONENT
====================== */
export default function CryptoDetails() {
  const { ticker } = useParams();

  if (!ticker) {
    return <p className="error">Ativo inválido.</p>;
  }

  const investment = investmentsData[ticker.toUpperCase()];

  if (!investment) {
    return (
      <div className="page">
        <p className="error">Ativo não encontrado.</p>
        <Link to="/crypto" className="details-link">
          ← Voltar ao mercado
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>
        {investment.name} ({ticker.toUpperCase()})
      </h1>

      <p>
        <strong>Categoria:</strong> {investment.type}
      </p>

      <p>
        <strong>Preço / Rentabilidade:</strong> {investment.price}
      </p>

      <p>
        <strong>Variação / Info:</strong> {investment.change}
      </p>

      <p>
        <strong>Risco:</strong> {investment.risk}
      </p>

      <p style={{ marginTop: "16px", maxWidth: "720px" }}>
        {investment.description}
      </p>

      <p style={{ marginTop: "24px", color: "#9ca3af" }}>
        Em breve: gráficos, histórico de desempenho, simulações e análises
        inteligentes.
      </p>

      <Link to="/crypto" className="details-link">
        ← Voltar ao mercado
      </Link>
    </div>
  );
}
