import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getArticles } from '../api/api';
import ArticleCard from '../components/ArticleCard';
import Pagination from '../components/Pagination';
import './HomePage.css';

export default function HomePage() {
  const [data, setData]       = useState(null);
  const [page, setPage]       = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getArticles(page, 6).then(r => setData(r.data)).finally(() => setLoading(false));
  }, [page]);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <h1 className="hero-title">Le blog qui vous <em>informe</em></h1>
          <p className="hero-sub">Découvrez les derniers articles publiés par nos auteurs.</p>
          <form className="hero-search" onSubmit={e => { e.preventDefault(); navigate(`/articles?q=${search}`); }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un article…"
              className="search-input"
            />
            <button type="submit" className="search-btn">Rechercher</button>
          </form>
        </div>
      </section>

      {/* Articles */}
      <section className="home-articles">
        <div className="wrap">
          <div className="section-head">
            <h2 className="section-title">Derniers articles</h2>
            <Link to="/articles" className="see-all">Voir tout →</Link>
          </div>
          {loading && <p className="state-text">Chargement…</p>}
          {!loading && data && (
            <>
              <div className="articles-grid">
                {data.content?.map(a => <ArticleCard key={a.id} article={a} />)}
                {!data.content?.length && <p className="state-text">Aucun article pour le moment.</p>}
              </div>
              <Pagination page={page} totalPages={data.totalPages} onChange={p => { setPage(p); window.scrollTo(0,0); }} />
            </>
          )}
        </div>
      </section>
    </div>
  );
}
