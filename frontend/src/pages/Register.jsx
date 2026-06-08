import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import Input from '../components/Input';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function mapErrors(errors = []) {
    return errors.reduce((acc, error) => {
      acc[error.field] = error.message;
      return acc;
    }, {});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setFieldErrors({});
    setLoading(true);

    try {
      await api.register(form);
      setMessage('Usuário criado com sucesso. Agora faça login.');
      setTimeout(() => navigate('/login'), 700);
    } catch (error) {
      setMessage(error.message);
      setFieldErrors(mapErrors(error.details));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page center-page">
      <section className="card auth-card">
        <p className="eyebrow">CRUD</p>
        <h1>Criar usuário</h1>
        <p className="muted">Esse formulário chama o endpoint público POST /api/users.</p>

        <form onSubmit={handleSubmit} className="form">
          <Input
            label="Nome"
            name="name"
            placeholder="Maria Silva"
            value={form.name}
            onChange={handleChange}
            error={fieldErrors.name}
          />

          <Input
            label="E-mail"
            name="email"
            type="email"
            placeholder="maria@email.com"
            value={form.email}
            onChange={handleChange}
            error={fieldErrors.email}
          />

          <Input
            label="Senha"
            name="password"
            type="password"
            placeholder="mínimo 6 caracteres"
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
          />

          {message && <div className="alert">{message}</div>}

          <button className="primary-button" disabled={loading}>
            {loading ? 'Criando...' : 'Criar usuário'}
          </button>
        </form>

        <p className="muted small">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </section>
    </main>
  );
}
