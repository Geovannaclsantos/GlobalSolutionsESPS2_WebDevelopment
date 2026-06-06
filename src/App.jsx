import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home        from './pages/Home';
import Problema    from './pages/Problema';
import Solucao     from './pages/Solucao';
import Tecnologia  from './pages/Tecnologia';
import Dashboard   from './pages/Dashboard';
import RegionDetail from './pages/RegionDetail';
import Impacto     from './pages/Impacto';
import './styles/global.css';
import './styles/components.css';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/problema"    element={<Problema />} />
        <Route path="/solucao"     element={<Solucao />} />
        <Route path="/tecnologia"  element={<Tecnologia />} />
        <Route path="/dashboard"   element={<Dashboard />} />
        <Route path="/dashboard/:id" element={<RegionDetail />} />
        <Route path="/impacto"     element={<Impacto />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
