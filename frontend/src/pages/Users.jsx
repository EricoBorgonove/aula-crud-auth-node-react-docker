import { useEffect, useState } from 'react';
import { api } from '../api/api';
import Input from '../components/Input';

const emptyForm = { name: '', email: '', password: '' };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadUsers() {
    const data = await api.listUsers();
    setUsers(data.users);
  }

  useEffect(() => {
    loadUsers().catch((err) => setError(err.message));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function startEdit(user) {
    setEditingId(user.id);
    setForm({ name: user.name, email: user.email, password: '' });
    setMessage('');
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      if (editingId) {
        const payload = {
          name: form.name,
          email: form.email,
          ...(form.password ? { password: form.password } : {})
        };

        await api.updateUser(editingId, payload);
        setMessage('Usuário atualizado com sucesso.');
      } else {
        await api.createUser(form);
        setMessage('Usuário criado com sucesso.');
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteUser(id) {
    const confirmed = window.confirm('Deseja remover este usuário?');

    if (!confirmed) return;

    try {
      await api.deleteUser(id);
      setMessage('Usuário removido com sucesso.');
      await loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">CRUD protegido</p>
        <h1>Gerenciar usuários</h1>
        <p className="muted">
          Listar, atualizar e remover exigem token. Criar usuário está público para permitir cadastro.
        </p>

        <form onSubmit={handleSubmit} className="form user-form">
          <Input
            label="Nome"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nome do usuário"
          />

          <Input
            label="E-mail"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="usuario@email.com"
          />

          <Input
            label={editingId ? 'Nova senha opcional' : 'Senha'}
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="mínimo 6 caracteres"
          />

          <div className="form-actions">
            <button className="primary-button" disabled={loading}>
              {editingId ? 'Salvar edição' : 'Criar usuário'}
            </button>

            {editingId && (
              <button type="button" className="secondary-button" onClick={cancelEdit}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        {message && <div className="alert">{message}</div>}
        {error && <div className="alert error">{error}</div>}

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Perfil</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td className="actions-cell">
                    <button type="button" onClick={() => startEdit(user)}>Editar</button>
                    <button type="button" className="danger-button" onClick={() => deleteUser(user.id)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
