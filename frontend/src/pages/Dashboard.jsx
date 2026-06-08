import { useEffect, useState } from 'react';
import { api } from '../api/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [privateMessage, setPrivateMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const meData = await api.me();
        const messageData = await api.privateMessage();
        setUser(meData.user);
        setPrivateMessage(messageData.message);
      } catch (err) {
        setError(err.message);
      }
    }

    loadData();
  }, []);

  return (
    <main className="page">
      <section className="hero card">
        <p className="eyebrow">Rota protegida</p>
        <h1>Dashboard logado</h1>
        <p className="muted">
          Essa tela só abre quando existe token salvo no navegador.
        </p>

        {error && <div className="alert error">{error}</div>}

        {user && (
          <div className="grid-two">
            <article className="info-box">
              <strong>Usuário autenticado</strong>
              <span>{user.name}</span>
              <small>{user.email}</small>
            </article>

            <article className="info-box success-box">
              <strong>Resposta da API protegida</strong>
              <span>{privateMessage}</span>
            </article>
          </div>
        )}
      </section>
    </main>
  );
}
