import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

interface Ativo {
  nome: string;
  preco: string;
  variacao: string;
}

export default function AssetDetails() {
  const { ticker } = useParams<{ ticker: string }>();
  const [ativo, setAtivo] = useState<Ativo | null>(null);

  useEffect(() => {
    // Dados simulados
    const ativosSimulados: Record<string, Ativo> = {
      PETR4: { nome: "Petrobras", preco: "R$ 38,50", variacao: "+1.2%" },
      MGLU3: { nome: "Magazine Luiza", preco: "R$ 2,15", variacao: "-0.5%" },
      VALE3: { nome: "Vale", preco: "R$ 65,20", variacao: "+0.8%" },
    };

    if (ticker && ativosSimulados[ticker]) {
      setAtivo(ativosSimulados[ticker]);
    }
  }, [ticker]);

  if (!ativo) return <p>Carregando detalhes...</p>;

  return (
    <main style={{ padding: "20px" }}>
      <h1>{ativo.nome} ({ticker})</h1>
      <p>Preço atual: {ativo.preco}</p>
      <p>
        Variação: <span style={{ color: ativo.variacao.startsWith("+") ? "green" : "red" }}>
          {ativo.variacao}
        </span>
      </p>
      <p>Aqui você pode adicionar gráficos, histórico de preço, notícias ou análises detalhadas do ativo.</p>
    </main>
  );
}
