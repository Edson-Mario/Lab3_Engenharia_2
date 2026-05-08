import { useAuth } from '../context/AuthContext';
import './NewsCard.css';

export default function NewsCard({ article }) {
  const { user, favorites, toggleFavorite } = useAuth();
  const isFavorite = favorites.some((item) => item.url === article.url);

  return (
    <article className="card">
      <img src={article.urlToImage} alt={article.title} />
      <div className="card-body">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <div className="card-meta">
          <span>{article.source}</span>
          <span>{new Date(article.publishedAt).toLocaleDateString('pt-BR')}</span>
        </div>
        <div className="card-actions">
          <a className="button-link btn-secondary" href={article.url} target="_blank" rel="noreferrer">
            Ler original
          </a>
          {user && (
            <button
              className={`btn ${isFavorite ? 'btn-danger' : 'btn-primary'}`}
              onClick={() => toggleFavorite(article)}
            >
              {isFavorite ? 'Remover' : 'Favorito'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
