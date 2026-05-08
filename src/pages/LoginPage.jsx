import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password });
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate('/');
  };

  return (
    <section className="form-card">
      <h2>Login</h2>
      <p className="inline-note">Acesse sua conta para ver as notícias e gerenciar favoritos.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Entrar
          </button>
          <Link className="button-link btn-secondary" to="/register">
            Registrar
          </Link>
        </div>
      </form>
    </section>
  );
}
