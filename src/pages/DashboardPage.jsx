import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const {
    user,
    favorites,
    preferredCategories,
    ALL_CATEGORIES,
    updatePreferences
  } = useAuth();
  const [tempCategories, setTempCategories] = useState(preferredCategories);

  const handleToggleCategory = (category) => {
    const updated = tempCategories.includes(category)
      ? tempCategories.filter((item) => item !== category)
      : [...tempCategories, category];
    setTempCategories(updated);
  };

  const handleSave = () => {
    updatePreferences(tempCategories);
  };

  return (
    <section>
      <div className="section-title">Dashboard</div>
      <p className="inline-note">Olá, {user?.name}. Aqui você pode ajustar suas preferências e ver seus favoritos.</p>
      <div className="dashboard-summary-grid">
        <div className="card summary-card">
          <div className="card-body">
            <h3>Favoritos</h3>
            <p className="summary-value">{favorites.length}</p>
            <p className="summary-description">Artigos adicionados aos seus favoritos.</p>
          </div>
        </div>
        <div className="card summary-card">
          <div className="card-body">
            <h3>Categorias</h3>
            <p className="summary-value">{preferredCategories.length}</p>
            <p className="summary-description">Categorias preferidas selecionadas no seu perfil.</p>
          </div>
        </div>
      </div>
      <div className="section-title">Configurar categorias</div>
      <div className="categories-management">
        <div className="categories-section">
          <h4>Categorias preferidas</h4>
          <div className="categories-list">
            {tempCategories.length === 0 ? (
              <p className="inline-note">Nenhuma categoria selecionada</p>
            ) : (
              tempCategories.map((category) => (
                <div key={category} className="category-item">
                  <span>{category}</span>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => handleToggleCategory(category)}
                    type="button"
                  >
                    Remover
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="categories-section">
          <h4>Adicionar categorias</h4>
          <div className="categories-list">
            {ALL_CATEGORIES.filter((category) => !tempCategories.includes(category)).map((category) => (
              <div key={category} className="category-item">
                <span>{category}</span>
                <button
                  className="btn btn-primary btn-small"
                  onClick={() => handleToggleCategory(category)}
                  type="button"
                >
                  Adicionar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="form-actions" style={{ marginTop: '1rem' }}>
        <button className="btn btn-primary" type="button" onClick={handleSave}>
          Salvar preferências
        </button>
      </div>
    </section>
  );
}
