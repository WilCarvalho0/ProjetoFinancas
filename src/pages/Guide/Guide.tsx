import "./Guide.css";

/* =========================
   TIPAGENS
========================= */
type Investimento = {
  nome: string;
  ticker: string;
  mercado?: string;
};

type VideoEducacional = {
  titulo: string;
  link: string;
};

/* =========================
   DADOS (FACILITA MANUTENÇÃO)
========================= */
const INVESTIMENTOS: Investimento[] = [
  { nome: "Petrobras", ticker: "PETR4", mercado: "BVMF" },
  { nome: "Vale", ticker: "VALE3", mercado: "BVMF" },
  { nome: "Fundo Imobiliário XPTO", ticker: "XPTO11", mercado: "BVMF" },
  { nome: "Bitcoin", ticker: "BTC", mercado: "CRYPTO" },
];

const VIDEOS: VideoEducacional[] = [
  {
    titulo: "Aula completa para iniciantes em investimentos",
    link: "https://www.youtube.com/watch?v=Q6x0xnI0uCg",
  },
  {
    titulo: "Educação financeira – aula completa sobre finanças pessoais",
    link: "https://www.youtube.com/watch?v=dunfejH4Q9o",
  },
  {
    titulo: "Como eu começaria a investir hoje – passo a passo",
    link: "https://www.youtube.com/watch?v=JdoBe9hXRTE",
  },
  {
    titulo: "Canal Me Poupe! – dicas de finanças e investimentos",
    link: "https://www.youtube.com/@MePoupe",
  },
];

/* =========================
   COMPONENTE
========================= */
export default function Guide() {
  return (
    <main className="guide-container">
      <header className="guide-header">
        <h1>Guia do Investidor Iniciante</h1>
        <p>
          Aprenda os primeiros passos para investir com mais segurança,
          organização e estratégia.
        </p>
      </header>

      <section className="guide-section">
        <h2>1. Organize sua vida financeira</h2>
        <p>
          Antes de investir, quite dívidas, construa uma reserva de emergência
          e tenha controle sobre seus gastos mensais.
        </p>
      </section>

      <section className="guide-section">
        <h2>2. Defina seu perfil de investidor</h2>
        <p>
          Entenda se você é <strong>Conservador</strong>,{" "}
          <strong>Moderado</strong> ou <strong>Arrojado</strong>. Isso influencia
          diretamente nos investimentos mais adequados para você.
        </p>
      </section>

      <section className="guide-section">
        <h2>3. Conheça os principais tipos de investimento</h2>
        <ul className="investments-list">
          {INVESTIMENTOS.map((investimento) => (
            <li key={investimento.ticker}>
              <a
                href={`https://www.google.com/finance/quote/${investimento.ticker}:${investimento.mercado}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {investimento.nome} ({investimento.ticker})
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="guide-section">
        <h2>4. Monte um portfólio diversificado</h2>
        <p>
          Distribua seus investimentos entre diferentes ativos para reduzir
          riscos e buscar melhores resultados no longo prazo.
        </p>
      </section>

      <section className="guide-section">
        <h2>5. Acompanhe e faça ajustes</h2>
        <p>
          Revise seu portfólio periodicamente e ajuste conforme seus objetivos,
          prazos e mudanças no mercado.
        </p>
      </section>

      <section className="guide-section">
        <h2>Conteúdos recomendados</h2>
        <div className="videos-list">
          {VIDEOS.map((video) => (
            <a
              key={video.link}
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              className="video-link"
            >
              {video.titulo}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
