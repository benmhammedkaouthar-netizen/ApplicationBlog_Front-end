import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createArticle, updateArticle, getArticle } from '../api/api';
import ImageUploader from '../components/ImageUploader';
import './EditorPage.css';

export default function EditorPage() {
  const { id } = useParams();
  const isEdit  = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', excerpt: '', content: '', category: '', tags: '', imageUrl: '' });
  const [loading, setLoading]   = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError]       = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getArticle(id).then(r => {
      const a = r.data;
      setForm({ title: a.title, excerpt: a.excerpt || '', content: a.content, category: a.category || '', tags: a.tags?.join(', ') || '', imageUrl: a.imageUrl || '' });
    }).catch(() => setError('Article introuvable.')).finally(() => setFetching(false));
  }, [id]);

  const ch = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
      if (isEdit) await updateArticle(id, payload);
      else        await createArticle(payload);
      navigate('/dashboard');
    } catch { setError('Erreur lors de la sauvegarde.'); }
    finally { setLoading(false); }
  };

  if (fetching) return <p className="editor-state">Chargement…</p>;

  return (
    <div className="editor-page">
      <div className="wrap-sm">
        <div className="editor-header">
          <h1 className="editor-title">{isEdit ? 'Modifier l\'article' : 'Nouvel article'}</h1>
          <button className="editor-cancel" onClick={() => navigate(-1)}>Annuler</button>
        </div>

        {error && <p className="editor-error">{error}</p>}

        <form onSubmit={submit} className="editor-form">
          <div className="field">
            <label>Titre *</label>
            <input name="title" value={form.title} onChange={ch} required placeholder="Titre de l'article" />
          </div>

          <div className="field">
            <label>Image de couverture</label>
            <ImageUploader
              currentUrl={form.imageUrl}
              onUpload={url => setForm(f => ({ ...f, imageUrl: url }))}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label>Catégorie</label>
              <input name="category" value={form.category} onChange={ch} placeholder="Tech, Voyage…" />
            </div>
            <div className="field">
              <label>Tags (séparés par des virgules)</label>
              <input name="tags" value={form.tags} onChange={ch} placeholder="react, blog, web" />
            </div>
          </div>

          <div className="field">
            <label>Résumé</label>
            <textarea name="excerpt" value={form.excerpt} onChange={ch} rows={2} placeholder="Courte description de l'article…" />
          </div>

          <div className="field">
            <label>Contenu (HTML) *</label>
            <textarea name="content" value={form.content} onChange={ch} required rows={14} placeholder="<p>Votre contenu ici…</p>" />
          </div>

          <div className="editor-actions">
            <button type="submit" className="editor-submit" disabled={loading}>
              {loading ? 'Sauvegarde…' : (isEdit ? 'Mettre à jour' : 'Publier')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
