import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birth: "",
    cpf: "",
    password: "",
    profile: "Moderado",
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, birth, cpf, password, profile } = formData;
    if (name && email && phone && birth && cpf && password && profile) {
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPhone", phone);
      localStorage.setItem("userBirth", birth);
      localStorage.setItem("userCPF", cpf);
      localStorage.setItem("investorProfile", profile);
      localStorage.setItem("isLogged", "true");
      alert("Conta criada com sucesso! Bem-vindo ao Finanças Pro.");
      navigate("/dashboard");
    } else {
      alert("Preencha todos os campos obrigatórios.");
    }
  };

  return (
    <main className="signup-container">
      <div className="signup-card">
        <h1>Criar Conta</h1>
        <p>Junte-se ao <strong>Finanças PRO</strong> e comece a investir com inteligência.</p>

        <form onSubmit={handleSignup}>
          <div className="input-group">
            <label>Nome Completo</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Seu nome completo" />
          </div>

          <div className="input-group">
            <label>E-mail</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="seu@email.com" />
          </div>

          <div className="input-group">
            <label>Telefone</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="(00) 00000-0000" />
          </div>

          <div className="input-group">
            <label>Data de Nascimento</label>
            <input type="date" name="birth" value={formData.birth} onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>CPF</label>
            <input type="text" name="cpf" value={formData.cpf} onChange={handleChange} placeholder="000.000.000-00" />
          </div>

          <div className="input-group">
            <label>Perfil de Investidor</label>
            <select name="profile" value={formData.profile} onChange={handleChange}>
              <option value="Conservador">Conservador</option>
              <option value="Moderado">Moderado</option>
              <option value="Arrojado">Arrojado</option>
            </select>
          </div>

          <div className="input-group">
            <label>Senha</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="********" />
          </div>

          <button type="submit" className="signup-button">Cadastrar</button>
        </form>

        <p className="login-link">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
