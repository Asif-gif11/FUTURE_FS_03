import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import ProductDetail43 from './pages/ProductDetail43';
import ProductDetail32 from './pages/ProductDetail32';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/55" element={<ProductDetail />} />
      <Route path="/product/43" element={<ProductDetail43 />} />
      <Route path="/product/32" element={<ProductDetail32 />} />
    </Routes>
  );
}

export default App;

