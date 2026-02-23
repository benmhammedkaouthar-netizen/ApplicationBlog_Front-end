import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getArticles, deleteArticle } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';

const fmt = (d) => d ? new Date(d).toLocaleDateString('fr-FR') : '';

export default function DashboardPage() {
  const { user } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    getArticles(0, 50)
      .then(r => setArticles((r.data.content || []).filter(a => a.author?.id === user?.id)))
      .finally(() => setLoading(false));
  }, [user]);

  const del = async (id) => {
    if (!confirm('Supprimer cet article ?')) return;
    await deleteArticle(id);
    setArticles(p => p.filter(a => a.id !== id));
  };

  return (
    <div className="dash-page">
      <div className="wrap">
        <div className="dash-head">
          <div>
            <h1 className="dash-title">Mon Dashboard</h1>
            <p className="dash-sub">Bonjour, {user?.username} 👋</p>
          </div>
          <Link to="/editor" className="dash-new">+ Nouvel article</Link>
        </div>

        {loading && <p className="dash-state">Chargement…</p>}
        {!loading && (
          <div className="dash-table">
            {articles.length === 0 && (
              <div className="dash-empty">
                <p>Vous n'avez pas encore d'articles.</p>
                <Link to="/editor" className="dash-new">Écrire mon premier article →</Link>
              </div>
            )}
            {articles.map(a => (
              <div key={a.id} className="dash-row">
                {a.imageUrl && <img src={a.imageUrl} alt="" className="dash-thumb" />}
                <div className="dash-info">
                  <Link to={`/articles/${a.slug}`} className="dash-art-title">{a.title}</Link>
                  <span className="dash-date">{fmt(a.createdAt)}</span>
                </div>
                <div className="dash-actions">
                  <Link to={`/editor/${a.id}`} className="dash-edit">Modifier</Link>
                  <button className="dash-del" onClick={() => del(a.id)}>Supprimer</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
