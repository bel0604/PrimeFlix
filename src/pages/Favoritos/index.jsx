// src/pages/Favoritos.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./favoritos.css"; // se quiser estilizar

function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favoritos")) || [];
    setFavoritos(favs);
  }, []);

  return (
    <div className="favoritos-page">
      <h1>Meus Filmes Favoritos 🎬</h1>
      <div className="filmes-container">
        {favoritos.length === 0 ? (
          <p>Você ainda não adicionou nenhum favorito.</p>
        ) : (
          favoritos.map((filme) => (
            <Link to={`/filme/${filme.id}`} key={filme.id} className="filme-card">
              <img
                src={`https://image.tmdb.org/t/p/w300${filme.poster_path}`}
                alt={filme.title}
              />
              <h2>{filme.title}</h2>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Favoritos;
