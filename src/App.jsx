import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import LayoutInstitucional from './components/LayoutInstitucional.jsx';
import Inicio from './pages/institucional/Inicio.jsx';
import Servicios from './pages/institucional/Servicios.jsx';
import Nosotros from './pages/institucional/Nosotros.jsx';
import Contacto from './pages/institucional/Contacto.jsx';
import Login from './pages/institucional/Login.jsx';
import Registro from './pages/institucional/Registro.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<LayoutInstitucional />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
