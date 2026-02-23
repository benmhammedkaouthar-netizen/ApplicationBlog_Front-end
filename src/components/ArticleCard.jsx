import { Link } from 'react-router-dom';
import './ArticleCard.css';

const fmt = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

export default function ArticleCard({ article }) {
  return (
    <article className="card">
      {article.imageUrl && (
        <Link to={`/articles/${article.slug}`} className="card-img-wrap">
          <img src={article.imageUrl} alt={article.title} className="card-img" loading="lazy" />
        </Link>
      )}
      <div className="card-body">
        {article.category && <span className="card-cat">{article.category}</span>}
        <h2 className="card-title">
          <Link to={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>
        {article.excerpt && <p className="card-excerpt">{article.excerpt?.slice(0, 120)}...</p>}
        <div className="card-meta">
          <span>{article.author?.username}</span>
          <span>{fmt(article.createdAt)}</span>
        </div>
      </div>
    </article>
  );
}
