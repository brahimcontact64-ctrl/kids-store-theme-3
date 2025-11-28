import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/fr/home" replace />} />
        <Route path="/fr/home" element={<HomePage lang="fr" />} />
        <Route path="/fr/categories" element={<HomePage lang="fr" />} />
        <Route path="/fr/products" element={<HomePage lang="fr" />} />
        <Route path="/fr/product/:id" element={<HomePage lang="fr" />} />

        <Route path="/ar/home" element={<HomePage lang="ar" />} />
        <Route path="/ar/categories" element={<HomePage lang="ar" />} />
        <Route path="/ar/products" element={<HomePage lang="ar" />} />
        <Route path="/ar/product/:id" element={<HomePage lang="ar" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
