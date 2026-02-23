import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAuthor } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); };

  return (
    <header className="navbar">
      <div className="wrap navbar-inner">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">AB</span>
          <span className="logo-text">AppBlog</span>
        </Link>

        {/* Nav links */}
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Accueil</NavLink>
          <NavLink to="/articles" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Articles</NavLink>
          {isAuthor && (
            <NavLink to="/dashboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} onClick={() => setOpen(false)}>Dashboard</NavLink>
          )}
        </nav>

        {/* Auth */}
        <div className="nav-auth">
          {user ? (
            <>
              <span className="nav-user">{user.username}</span>
              {isAuthor && <Link to="/editor" className="btn-sm btn-primary" onClick={() => setOpen(false)}>+ Article</Link>}
              <button className="btn-sm btn-ghost" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-sm btn-ghost">Connexion</Link>
              <Link to="/register" className="btn-sm btn-primary">S'inscrire</Link>
            </>
          )}
        </div>

        {/* Burger */}
        <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
