import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="page">
      <h1>Página não encontrada</h1>
      <p>O endereço que procuras não existe.</p>
      <Link to="/" className="btn btn-primary">Ir para o início</Link>
    </div>
  );
}
