import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import Input from '../components/Input';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const data = await api.login(form);
      api.setToken(data.token);
      navigate('/dashboard');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page center-page">
      <section className="card auth-card">
        <p className="eyebrow">Autenticação</p>
        <h1>Entrar no sistema</h1>
        <p className="muted">Informe e-mail e senha para receber o token JWT.</p>

        <form onSubmit={handleSubmit} className="form">
          <Input
            label="E-mail"
            name="email"
            type="email"
            placeholder="seu@email.com"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Senha"
            name="password"
            type="password"
            placeholder="mínimo 6 caracteres"
            value={form.password}
            onChange={handleChange}
          />

          {message && <div className="alert error">{message}</div>}

          <button className="primary-button" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="muted small">
          Ainda não tem conta? <Link to="/register">Criar usuário</Link>
        </p>
      </section>
    </main>
  );
}
