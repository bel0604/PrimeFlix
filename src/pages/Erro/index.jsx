import { Link } from "react-router-dom";
import "./erro.css"; // estilos gerais

function Erro() {
  return (
    <div className="not-found">
      <h1>❌ Erro 404 - Página não encontrada</h1>
      <p>A página que você procura não existe.</p>
      <Link to="/" className="botao-erro">
        🎬 Veja todos os filmes
      </Link>
    </div>
  );
}

export default Erro;
