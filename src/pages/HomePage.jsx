import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchNews } from '../services/newsService';
import NewsCard from '../components/NewsCard';
import CategoryFilter from '../components/CategoryFilter';

export default function HomePage() {
  const { ALL_CATEGORIES, preferredCategories } = useAuth();
  const [category, setCategory] = useState('todas');
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const currentCategory = category === 'todas' ? '' : category;

  const title = useMemo(() => {
    if (category === 'todas') return 'Últimas notícias';
    return `Categoria: ${category}`;
  }, [category]);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchNews(currentCategory, 1)
      .then((data) => {
        setArticles(data);
        setHasMore(data.length >= 8);
      })
      .finally(() => setLoading(false));
  }, [currentCategory]);

  useEffect(() => {
    const handleScroll = () => {
      if (!hasMore || loading) return;
      const threshold = 270;
      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - threshold;
      if (atBottom) {
        setLoading(true);
        const nextPage = page + 1;
        fetchNews(currentCategory, nextPage)
          .then((data) => {
            if (!data.length) {
              setHasMore(false);
              return;
            }
            setArticles((prev) => [...prev, ...data]);
            setPage(nextPage);
            setHasMore(data.length >= 8);
          })
          .finally(() => setLoading(false));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentCategory, hasMore, loading, page]);

  return (
    <section>
      <div className="hero-section">
        <div>
          <p className="inline-note">Bem-vindo ao seu hub de notícias</p>
          <h1>Notícias organizadas por categorias, com seus favoritos sempre à mão.</h1>
          <p className="hero-description">
            Explore tecnologia, desporto, saúde, ciência, negócios e entretenimento de forma simples e envolvente.
            Salve os artigos mais relevantes e acompanhe as suas preferências em um único lugar.
          </p>
        </div>
      </div>
      <div className="section-title">{title}</div>
      <p className="inline-note">Suas categorias favoritas: {preferredCategories.join(', ')}</p>
      <CategoryFilter categories={ALL_CATEGORIES} selected={category} onSelect={setCategory} />
      <div className="grid-cards">
        {articles.map((article) => (
          <NewsCard key={article.url} article={article} />
        ))}
      </div>
      {loading && <p className="inline-note">Carregando mais notícias...</p>}
      {!loading && !hasMore && <p className="inline-note">Sem mais notícias por enquanto.</p>}
    </section>
  );
}
