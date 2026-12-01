import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { ImpressumPage } from './pages/ImpressumPage';

const LinksRedirect = () => {
  window.location.replace('/links/index.html');
  return null;
};

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          {/* Statische Linkseite (public/links/) – falls der Server /links an die SPA gibt */}
          <Route path="/links" element={<LinksRedirect />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App
