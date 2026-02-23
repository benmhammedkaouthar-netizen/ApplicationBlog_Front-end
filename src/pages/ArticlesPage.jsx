import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArticles } from '../api/api';
import ArticleCard from '../components/ArticleCard';
import Pagination from '../components/Pagination';
import './ArticlesPage.css';

export default function ArticlesPage() {
  const [params, setParams] = useSearchParams();
  const keyword = params.get('q') || '';
  const pageNum = parseInt(params.get('page') || '0');

  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState(keyword);

  useEffect(() => {
    setLoading(true);
    getArticles(pageNum, 9, keyword).then(r => setData(r.data)).finally(() => setLoading(false));
  }, [keyword, pageNum]);

  const handleSearch = (e) => {
    e.preventDefault();
    setParams(search ? { q: search } : {});
  };

  const handlePage = (p) => {
    const next = new URLSearchParams(params);
    next.set('page', p);
    setParams(next);
    window.scrollTo(0, 0);
  };

  return (
    <div className="articles-page">
      <div className="wrap">
        <div className="ap-header">
          <div>
            <h1 className="ap-title">{keyword ? `"${keyword}"` : 'Tous les articles'}</h1>
            {data && <p className="ap-count">{data.totalElements} article{data.totalElements !== 1 ? 's' : ''}</p>}
          </div>
          <form className="ap-search" onSubmit={handleSearch}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher…"
              className="ap-input"
            />
            <button type="submit" className="ap-btn">Rechercher</button>
          </form>
        </div>

        {loading && <p className="state-text">Chargement…</p>}
        {!loading && data && (
          <>
            <div className="articles-grid">
              {data.content?.map(a => <ArticleCard key={a.id} article={a} />)}
              {!data.content?.length && <p className="state-text">Aucun résultat.</p>}
            </div>
            <Pagination page={pageNum} totalPages={data.totalPages} onChange={handlePage} />
          </>
        )}
      </div>
    </div>
  );
}
