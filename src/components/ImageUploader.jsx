import { useState, useRef } from 'react';
import { uploadImage } from '../api/api';
import './ImageUploader.css';

export default function ImageUploader({ onUpload, currentUrl }) {
  const [preview, setPreview]   = useState(currentUrl || '');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [isDragging, setDrag]   = useState(false);
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Fichier image uniquement (jpg, png, webp…)'); return; }
    if (file.size > 5 * 1024 * 1024)    { setError('Taille maximale : 5 Mo'); return; }

    setError('');
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    try {
      const res = await uploadImage(file);
      const url = res.data.url;   // ton API Spring retourne { url: "..." }
      setPreview(url);
      onUpload(url);
    } catch {
      setError('Erreur lors de l\'upload. Réessaye.');
      setPreview(currentUrl || '');
    } finally { setLoading(false); }
  };

  const onInput   = (e) => handleFile(e.target.files[0]);
  const onDrop    = (e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); };
  const onDragOver= (e) => { e.preventDefault(); setDrag(true);  };
  const onDragLeave= () => setDrag(false);

  return (
    <div className="uploader">
      <div
        className={`drop-zone ${isDragging ? 'drag-over' : ''} ${preview ? 'has-img' : ''}`}
        onClick={() => inputRef.current.click()}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        {loading && (
          <div className="up-spinner-wrap">
            <div className="up-spinner" />
            <span>Upload en cours…</span>
          </div>
        )}
        {!loading && preview && (
          <img src={preview} alt="Aperçu" className="drop-preview" />
        )}
        {!loading && !preview && (
          <div className="drop-placeholder">
            <span className="drop-icon">🖼️</span>
            <p>Glisse une image ici</p>
            <p className="drop-sub">ou <span className="drop-browse">clique pour choisir</span></p>
            <p className="drop-hint">JPG, PNG, WEBP — max 5 Mo</p>
          </div>
        )}
        {!loading && preview && (
          <div className="drop-overlay">
            <span>Changer l'image</span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={onInput}
      />

      {error && <p className="up-error">{error}</p>}
      {preview && !loading && (
        <button
          type="button"
          className="up-remove"
          onClick={(e) => { e.stopPropagation(); setPreview(''); onUpload(''); }}
        >
          ✕ Retirer l'image
        </button>
      )}
    </div>
  );
}
