import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage         from '../pages/HomePage';
import ArticlesPage     from '../pages/ArticlesPage';
import ArticleDetailPage from '../pages/ArticleDetailPage';
import LoginPage        from '../pages/LoginPage';
import RegisterPage     from '../pages/RegisterPage';
import DashboardPage    from '../pages/DashboardPage';
import EditorPage       from '../pages/EditorPage';

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"                element={<HomePage />} />
        <Route path="/articles"        element={<ArticlesPage />} />
        <Route path="/articles/:slug"  element={<ArticleDetailPage />} />
        <Route path="/login"           element={<LoginPage />} />
        <Route path="/register"        element={<RegisterPage />} />
        <Route path="/dashboard" element={<ProtectedRoute authorOnly><DashboardPage /></ProtectedRoute>} />
        <Route path="/editor"    element={<ProtectedRoute authorOnly><EditorPage /></ProtectedRoute>} />
        <Route path="/editor/:id"element={<ProtectedRoute authorOnly><EditorPage /></ProtectedRoute>} />
        <Route path="*" element={<div style={{textAlign:'center',padding:'80px 20px',color:'#a1a1aa'}}><h2 style={{fontSize:'3rem',fontWeight:800,marginBottom:12}}>404</h2><p>Page introuvable.</p><a href="/" style={{color:'#2563eb',fontWeight:700}}>← Accueil</a></div>} />
      </Routes>
    </>
  );
}
