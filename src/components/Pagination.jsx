import './Pagination.css';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="pagi">
      <button className="pagi-btn" onClick={() => onChange(page - 1)} disabled={page === 0}>← Préc.</button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i} className={`pagi-num ${i === page ? 'active' : ''}`} onClick={() => onChange(i)}>{i + 1}</button>
      ))}
      <button className="pagi-btn" onClick={() => onChange(page + 1)} disabled={page === totalPages - 1}>Suiv. →</button>
    </div>
  );
}
