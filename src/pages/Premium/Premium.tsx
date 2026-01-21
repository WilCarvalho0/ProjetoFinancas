import { useState } from "react";
import "./Premium.css";

type Plan = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
};

export default function Premium() {
  const [activePlan, setActivePlan] = useState<string | null>(
    localStorage.getItem("premiumPlan")
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  const plans: Plan[] = [
    {
      id: "basic",
      name: "Basic",
      price: "R$ 29/mês",
      description: "Ideal para começar a organizar suas finanças",
      features: [
        "Controle financeiro básico",
        "Dashboard simples",
        "Suporte por e-mail",
      ],
    },
    {
      id: "plus",
      name: "Plus",
      price: "R$ 59/mês",
      description: "Mais controle e automações inteligentes",
      features: [
        "Tudo do Basic",
        "Alertas inteligentes",
        "Relatórios mensais",
        "Recomendações automáticas",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      price: "R$ 99/mês",
      description: "Plano completo para performance financeira",
      highlight: true,
      features: [
        "Tudo do Plus",
        "Consultoria especializada",
        "Relatórios avançados",
        "Recomendações por IA",
        "Prioridade no suporte",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Sob consulta",
      description: "Para empresas e investidores avançados",
      features: [
        "Soluções personalizadas",
        "Acesso completo à plataforma",
        "Consultor dedicado",
        "Integrações exclusivas",
      ],
    },
  ];

  /* =========================
     AÇÕES
  ========================= */

  const handleSubscribe = (planId: string) => {
    localStorage.setItem("isPremium", "true");
    localStorage.setItem("premiumPlan", planId);
    setActivePlan(planId);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? plans.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === plans.length - 1 ? 0 : prev + 1
    );
  };

  const handleReset = () => {
    localStorage.removeItem("premiumPlan");
    localStorage.removeItem("isPremium");
    setActivePlan(null);
    setCurrentIndex(0);
  };

  return (
    <div className="premium-page">
      <header className="premium-header">
        <h1>Planos & Assinaturas</h1>
        <p>Escolha o plano ideal para evoluir sua vida financeira</p>
      </header>

      {/* =========================
          PLANO ATIVO
      ========================= */}
      {activePlan ? (
        <div className="premium-active">
          <h2>Plano ativo</h2>
          <p>
            Você está assinando o plano{" "}
            <strong>
              {plans.find((p) => p.id === activePlan)?.name}
            </strong>
          </p>

          <button className="btn-back" onClick={handleReset}>
            Voltar e escolher outro plano
          </button>
        </div>
      ) : (
        /* =========================
            SLIDER DE PLANOS
        ========================= */
        <div className="slider-wrapper">
          <button className="nav-btn left" onClick={handlePrev}>
            ‹
          </button>

          <div className="slider">
            {plans.map((plan, index) => {
              const position =
                index === currentIndex
                  ? "active"
                  : index < currentIndex
                  ? "left"
                  : "right";

              return (
                <div
                  key={plan.id}
                  className={`plan-card slide ${position} ${
                    plan.highlight ? "highlight" : ""
                  }`}
                  style={{
                    pointerEvents:
                      index === currentIndex ? "auto" : "none",
                    zIndex: index === currentIndex ? 3 : 1,
                  }}
                >
                  {plan.highlight && (
                    <span className="badge">Mais Popular</span>
                  )}

                  <h2>{plan.name}</h2>
                  <p className="price">{plan.price}</p>
                  <p className="description">{plan.description}</p>

                  <ul>
                    {plan.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="btn-subscribe"
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    Assinar plano
                  </button>
                </div>
              );
            })}
          </div>

          <button className="nav-btn right" onClick={handleNext}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}
