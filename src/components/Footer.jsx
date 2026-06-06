import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="ft-logo">Sinal <span>Livre</span></div>
      <nav className="ft-nav">
        <Link to="/">Início</Link>
        <Link to="/problema">Problema</Link>
        <Link to="/solucao">Solução</Link>
        <Link to="/tecnologia">Tecnologia</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/impacto">Impacto</Link>
      </nav>
      <p>FIAP · Engenharia de Software · 1º Ano · GS 2026</p>
    </footer>
  );
}
