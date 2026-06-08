import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';

export default function Navbar() {
  const navigate = useNavigate();
  const logged = Boolean(api.getToken());

  function logout() {
    api.removeToken();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link to="/dashboard" className="brand">CRUD Auth Aula</Link>

      <nav>
        {logged ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/users">Usuários</Link>
            <button type="button" onClick={logout}>Sair</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Cadastro</Link>
          </>
        )}
      </nav>
    </header>
  );
}
