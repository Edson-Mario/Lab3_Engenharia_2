import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, theme, setTheme } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">Agregador de Notícias</div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          Início
        </NavLink>
        {user && (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
              Dashboard
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'active' : '')}>
              Favoritos
            </NavLink>
          </>
        )}
      </div>
      <div className="nav-actions">
        <button
          className="btn btn-secondary"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
        </button>
        {user ? (
          <button className="btn btn-secondary" onClick={handleLogout}>
            Sair
          </button>
        ) : (
          <NavLink to="/login" className="btn btn-primary">
            Entrar
          </NavLink>
        )}
      </div>
    </nav>
  );
}
