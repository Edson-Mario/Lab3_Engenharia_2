import { createContext, useContext, useEffect, useState } from 'react';
import { getStoredData, saveStoredData } from '../utils/storage';

const AuthContext = createContext();

const ALL_CATEGORIES = [
  'tecnologia',
  'desporto',
  'saúde',
  'ciência',
  'negócios',
  'entretenimento'
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [preferredCategories, setPreferredCategories] = useState(['tecnologia', 'ciência']);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedUser = getStoredData('ag-news-user');
    const savedFavorites = getStoredData('ag-news-favorites') || [];
    const savedPreferredCategories = getStoredData('ag-news-preferences') || ['tecnologia', 'ciência'];
    const savedTheme = getStoredData('ag-news-theme') || 'dark';

    setUser(savedUser);
    setFavorites(savedFavorites);
    setPreferredCategories(savedPreferredCategories);
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.body.className = theme;
    saveStoredData('ag-news-theme', theme);
  }, [theme]);

  const login = ({ email, password }) => {
    const storedUsers = getStoredData('ag-news-users') || [];
    const foundUser = storedUsers.find(
      (account) => account.email === email && account.password === password
    );

    if (!foundUser) {
      return { error: 'Email ou palavra-passe inválidos.' };
    }

    setUser(foundUser);
    saveStoredData('ag-news-user', foundUser);
    return { success: true };
  };

  const register = ({ name, email, password }) => {
    const storedUsers = getStoredData('ag-news-users') || [];
    if (storedUsers.some((account) => account.email === email)) {
      return { error: 'Já existe uma conta com esse email.' };
    }

    const newUser = { name, email, password };
    const updatedUsers = [...storedUsers, newUser];
    saveStoredData('ag-news-users', updatedUsers);
    setUser(newUser);
    saveStoredData('ag-news-user', newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    saveStoredData('ag-news-user', null);
  };

  const toggleFavorite = (article) => {
    const exists = favorites.some((item) => item.url === article.url);
    const updated = exists
      ? favorites.filter((item) => item.url !== article.url)
      : [article, ...favorites];

    setFavorites(updated);
    saveStoredData('ag-news-favorites', updated);
  };

  const removeFavorite = (url) => {
    const updated = favorites.filter((item) => item.url !== url);
    setFavorites(updated);
    saveStoredData('ag-news-favorites', updated);
  };

  const updatePreferences = (categories) => {
    setPreferredCategories(categories);
    saveStoredData('ag-news-preferences', categories);
  };

  const toggleCategory = (category) => {
    const updated = preferredCategories.includes(category)
      ? preferredCategories.filter((item) => item !== category)
      : [...preferredCategories, category];
    updatePreferences(updated);
  };

  const value = {
    user,
    login,
    register,
    logout,
    favorites,
    toggleFavorite,
    removeFavorite,
    preferredCategories,
    ALL_CATEGORIES,
    updatePreferences,
    toggleCategory,
    theme,
    setTheme
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
