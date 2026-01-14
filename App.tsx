
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ArticleDetail from './pages/ArticleDetail';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Header from './components/Header';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        <ScrollToTop />
        
        {/* Welcome Popup */}
        {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}

        <Routes>
          {/* Main User Facing App */}
          <Route path="/" element={
            <>
              <Header toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
              <Home />
              <Footer />
            </>
          } />
          <Route path="/article/:id" element={
            <>
              <Header toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
              <ArticleDetail />
              <Footer />
            </>
          } />

          {/* CMS Admin Area */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/editor/:id" element={<Editor />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

// Helper to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default App;
