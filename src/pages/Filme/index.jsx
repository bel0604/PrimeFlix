import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import api from "../../services/api";
import "./filme.css";

function Filme() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [filme, setFilme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailer, setTrailer] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    async function loadFilme() { 
      try {
        const response = await api.get(`/movie/${id}`, {
          params: { api_key: "6b952d91075618c171718e86ef71847e", language: "pt-BR" },
        });
        setFilme(response.data);

        // Verifica se o filme já está nos favoritos
        const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
        setIsFavorite(favoritos.some(f => f.id === response.data.id));

        // Pegar trailer
        const videoResponse = await api.get(`/movie/${id}/videos`, {
          params: { api_key: "6b952d91075618c171718e86ef71847e", language: "pt-BR" },
        });

        const youtubeTrailer = videoResponse.data.results.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        );

        if (youtubeTrailer) {
          setTrailer(`https://www.youtube.com/watch?v=${youtubeTrailer.key}`);
        }

      } catch (error) {
        console.log("Erro ao buscar o filme:", error);
        navigate("/", { replace: true });
      } finally {
        setLoading(false);
      }
    }

    loadFilme();
  }, [id, navigate]);

  function toggleFavorite() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    let novosFavoritos;

    if (isFavorite) {
      novosFavoritos = favoritos.filter(f => f.id !== filme.id);
    } else {
      novosFavoritos = [...favoritos, filme];
    }

    localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    setIsFavorite(!isFavorite);
  }

  if (loading) return <p className="loading">Carregando filme...</p>;
  if (!filme) return <p className="not-found">Filme não encontrado 😢</p>;

  return (
    <div className="filme-page">
      <h1 className="filme-title">{filme.title}</h1>
      <div className="filme-container">
        <img
          src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
          alt={filme.title}
          className="filme-poster"
        />
        <div className="filme-info">
          <p className="filme-overview">{filme.overview}</p>
          <p><strong>Data de lançamento:</strong> {filme.release_date}</p>
          <p><strong>Avaliação:</strong> {filme.vote_average} / 10</p>
          <p><strong>Total de votos:</strong> {filme.vote_count}</p>
          <p><strong>Idioma original:</strong> {filme.original_language?.toUpperCase() || "N/A"}</p>

          {trailer && (
            <Button
              variant="contained"
              color="primary"
              style={{ marginTop: "20px" }}
              onClick={() => window.open(trailer, "_blank")}
            >
              Ver Trailer
            </Button>
          )}

          <Button
            variant={isFavorite ? "contained" : "outlined"}
            color="secondary"
            style={{ marginTop: "10px", marginLeft: "10px" }}
            onClick={toggleFavorite}
          >
            {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Filme;
