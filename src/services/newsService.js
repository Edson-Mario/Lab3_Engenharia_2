import axios from 'axios';
import { mockNews } from '../data/mockNews';

const API_KEY = process.env.REACT_APP_NEWS_API_KEY;
const API_URL = 'https://newsapi.org/v2/top-headlines';

const categoryMap = {
  tecnologia: 'technology',
  desporto: 'sports',
  saúde: 'health',
  ciência: 'science',
  negócios: 'business',
  entretenimento: 'entertainment'
};

export async function fetchNews(category, page = 1) {
  if (!API_KEY) {
    const filtered = mockNews.filter((item) =>
      category ? item.category === category : true
    );
    const start = (page - 1) * 8;
    return filtered.slice(start, start + 8);
  }

  const params = {
    apiKey: API_KEY,
    country: 'us',
    pageSize: 8,
    page,
    category: categoryMap[category] || 'general'
  };

  const response = await axios.get(API_URL, { params });
  return response.data.articles.map((article) => ({
    title: article.title,
    description: article.description,
    source: article.source.name,
    publishedAt: article.publishedAt,
    url: article.url,
    urlToImage: article.urlToImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: category || 'geral'
  }));
}
