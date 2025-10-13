import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api.jsx";
import { Button } from "@mui/material";
import "./home.css";

function Home() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favoritos, setFavoritos] = useState(
    JSON.parse(localStorage.getItem("favoritos")) || []
  );

  useEffect(() => {
    async function loadFilmes() {
      const response = await api.get("movie/now_playing", {
        params: {
          api_key: "6b952d91075618c171718e86ef71847e",
          language: "pt-BR",
          page: 1,
        },
      });
      setFilmes(response.data.results);
      setLoading(false);
    }

    loadFilmes();
  }, []);

  function toggleFavorite(filme) {
    let novosFavoritos;
    if (favoritos.some(f => f.id === filme.id)) {
      novosFavoritos = favoritos.filter(f => f.id !== filme.id);
    } else {
      novosFavoritos = [...favoritos, filme];
    }

    setFavoritos(novosFavoritos);
    localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
  }

  if (loading) return <div className="loading">Carregando filmes...</div>;

  return (
    <div className="home">
      <h1>Filmes em Cartaz 🎬</h1>
      <div className="filmes-container">
        {filmes.map((filme) => {
          const isFavorite = favoritos.some(f => f.id === filme.id);

          return (
            <div key={filme.id} className="filme-card">
              <Link to={`/filme/${filme.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w300${filme.poster_path}`}
                  alt={filme.title}
                />
                <h2>{filme.title}</h2>
              </Link>

              <Button
                variant={isFavorite ? "contained" : "outlined"}
                color="secondary"
                style={{ marginTop: "10px" }}
                onClick={() => toggleFavorite(filme)}
              >
                {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
