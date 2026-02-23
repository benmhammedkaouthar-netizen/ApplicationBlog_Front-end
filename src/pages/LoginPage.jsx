import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPage.css';

export default function LoginPage() {
  const [form, setForm]   = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/';

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await login(form); navigate(from, { replace: true }); }
    catch { setError('Identifiants incorrects.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><span className="auth-logo-icon">AB</span> AppBlog</div>
        <h1 className="auth-title">Connexion</h1>
        {error && <p className="auth-error">{error}</p>}
        <form onSubmit={submit} className="auth-form">
          <label>Nom d'utilisateur<input name="username" value={form.username} onChange={e => setForm(f=>({...f,username:e.target.value}))} required autoFocus /></label>
          <label>Mot de passe<input type="password" name="password" value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))} required /></label>
          <button type="submit" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</button>
        </form>
        <p className="auth-switch">Pas de compte ? <Link to="/register">S'inscrire</Link></p>
      </div>
    </div>
  );
}
