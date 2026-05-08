import { useAuth } from '../context/AuthContext';
import NewsCard from '../components/NewsCard';

export default function FavoritesPage() {
  const { favorites } = useAuth();

  return (
    <section>
      <div className="section-title">Favoritos</div>
      {favorites.length === 0 ? (
        <p className="inline-note">Você ainda não adicionou nenhum artigo aos favoritos.</p>
      ) : (
        <div className="grid-cards">
          {favorites.map((article) => (
            <NewsCard key={article.url} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
