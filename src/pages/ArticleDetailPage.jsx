import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getArticle, getComments, postComment, deleteComment } from '../api/api';
import { useAuth } from '../context/AuthContext';
import './ArticleDetailPage.css';

const fmt = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const ago = (d) => {
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff/60000), h = Math.floor(diff/3600000), day = Math.floor(diff/86400000);
  if (m < 1) return "À l'instant"; if (m < 60) return `Il y a ${m} min`; if (h < 24) return `Il y a ${h}h`; return `Il y a ${day}j`;
};

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [article, setArticle]       = useState(null);
  const [comments, setComments]     = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading]       = useState(true);
  const [sending, setSending]       = useState(false);
  const [error, setError]           = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    Promise.all([getArticle(slug), getComments(slug).catch(() => ({ data: [] }))])
      .then(([art, coms]) => { setArticle(art.data); setComments(coms.data); })
      .catch(() => setError('Article introuvable.'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSending(true);
    try {
      const res = await postComment(article.id, commentText);
      setComments(p => [res.data, ...p]);
      setCommentText('');
    } catch { alert('Erreur lors de l\'envoi.'); }
    finally { setSending(false); }
  };

  const handleDelete = async (id) => {
    await deleteComment(id);
    setComments(p => p.filter(c => c.id !== id));
  };

  if (loading) return <p className="adp-state">Chargement…</p>;
  if (error || !article) return <p className="adp-state adp-error">{error || 'Article introuvable.'}</p>;

  return (
    <div className="adp">
      {/* Header */}
      {article.imageUrl && (
        <div className="adp-hero">
          <img src={article.imageUrl} alt={article.title} className="adp-hero-img" />
        </div>
      )}

      <div className="wrap-sm">
        <div className="adp-header">
          {article.category && <span className="adp-cat">{article.category}</span>}
          <h1 className="adp-title">{article.title}</h1>
          <div className="adp-meta">
            <span className="adp-author">{article.author?.username}</span>
            <span>·</span>
            <time>{fmt(article.createdAt)}</time>
          </div>
        </div>

        {/* Content */}
        <div className="adp-content" dangerouslySetInnerHTML={{ __html: article.content }} />

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="adp-tags">
            {article.tags.map(t => <span key={t} className="adp-tag">#{t}</span>)}
          </div>
        )}

        {/* Comments */}
        <section className="adp-comments">
          <h2 className="adp-comments-title">Commentaires ({comments.length})</h2>

          {/* Form */}
          {user ? (
            <form className="comment-form" onSubmit={handleComment}>
              <textarea
                className="comment-input"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Votre commentaire…"
                rows={3}
                required
              />
              <button className="comment-btn" type="submit" disabled={sending}>
                {sending ? 'Envoi…' : 'Commenter'}
              </button>
            </form>
          ) : (
            <p className="comment-guest">
              <a href="/login" className="comment-link">Connectez-vous</a> pour commenter.
            </p>
          )}

          {/* List */}
          <ul className="comment-list">
            {comments.map(c => (
              <li key={c.id} className="comment-item">
                <div className="comment-avatar">{c.author?.username?.[0]?.toUpperCase()}</div>
                <div className="comment-body">
                  <div className="comment-head">
                    <strong>{c.author?.username}</strong>
                    <span className="comment-time">{ago(c.createdAt)}</span>
                    {(user?.id === c.author?.id || user?.role === 'ADMIN') && (
                      <button className="comment-del" onClick={() => handleDelete(c.id)}>✕</button>
                    )}
                  </div>
                  <p className="comment-text">{c.content}</p>
                </div>
              </li>
            ))}
            {!comments.length && <p className="no-comments">Aucun commentaire. Soyez le premier !</p>}
          </ul>
        </section>
      </div>
    </div>
  );
}
