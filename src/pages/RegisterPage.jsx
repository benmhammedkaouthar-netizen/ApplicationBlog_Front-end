import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPage.css';

export default function RegisterPage() {
  const [form, setForm]   = useState({ username: '', email: '', password: '', role: 'READER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const ch = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await register(form); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Erreur lors de l\'inscription.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><span className="auth-logo-icon">AB</span> AppBlog</div>
        <h1 className="auth-title">Créer un compte</h1>
        {error && <p className="auth-error">{error}</p>}
        <form onSubmit={submit} className="auth-form">
          <label>Nom d'utilisateur<input name="username" value={form.username} onChange={ch} required /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={ch} required /></label>
          <label>Mot de passe<input type="password" name="password" value={form.password} onChange={ch} required minLength={6} /></label>
          <label>Rôle
            <select name="role" value={form.role} onChange={ch}>
              <option value="READER">Lecteur</option>
              <option value="AUTHOR">Auteur</option>
            </select>
          </label>
          <button type="submit" disabled={loading}>{loading ? 'Inscription…' : "S'inscrire"}</button>
        </form>
        <p className="auth-switch">Déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </div>
    </div>
  );
}
