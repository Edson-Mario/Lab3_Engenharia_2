import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password.length < 6) {
      setError('A palavra-passe precisa ter pelo menos 6 caracteres.');
      return;
    }

    const result = register({ name, email, password });
    if (result.error) {
      setError(result.error);
      return;
    }

    navigate('/');
  };

  return (
    <section className="form-card">
      <h2>Registrar</h2>
      <p className="inline-note">Crie sua conta para salvar categorias preferidas e favoritos.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nome completo</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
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
            Criar conta
          </button>
          <Link className="button-link btn-secondary" to="/login">
            Já tenho conta
          </Link>
        </div>
      </form>
    </section>
  );
}
