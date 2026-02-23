import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, authorOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div style={{textAlign:'center',padding:'80px',color:'#a1a1aa'}}>Chargement…</div>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (authorOnly && user.role !== 'AUTHOR' && user.role !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}
