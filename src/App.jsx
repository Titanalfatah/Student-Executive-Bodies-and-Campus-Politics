import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext'; // Import Context
import Home from './pages/Home';
import Presentation from './pages/Presentation';
import LanguageSwitcher from './components/LanguageSwitcher'; // Import Switcher

import ArticleDetail from './pages/ArticleDetail';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <main className="font-sans antialiased text-slate-900 bg-white relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/section/:id" element={<Presentation />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
          </Routes>

          {/* Global Language Switcher */}
          <LanguageSwitcher />
        </main>
      </Router>
    </LanguageProvider>
  );
}

export default App;
