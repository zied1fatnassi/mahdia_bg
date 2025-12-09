import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingPage from './components/LoadingPage';
import ChatButton from './components/ChatButton';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import CreatePost from './pages/CreatePost';
import Article from './pages/Article';
import Events from './pages/Events';
import Event from './pages/Event';
import Economy from './pages/Economy';
import Resources from './pages/Resources';
import Entrepreneurs from './pages/Entrepreneurs';
import Contact from './pages/Contact';
import Questionnaire from './pages/Questionnaire';
import Auth from './pages/Auth';
import AuthCallback from './pages/AuthCallback';
import CompleteProfile from './pages/CompleteProfile';
import TwoFactorVerify from './pages/TwoFactorVerify';
import TwoFactorAuth from './pages/TwoFactorAuth';
import Account from './pages/Account';
import Admin from './pages/Admin';
import Legal from './pages/Legal';
import Chatbot from './pages/Chatbot';

// Styles
import './styles/index.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <LoadingPage onLoadingComplete={handleLoadingComplete} />}
      {!isLoading && (
        <ThemeProvider>
          <Router>
            <Routes>
              {/* Admin has its own layout */}
              <Route path="/admin" element={<Admin />} />

              {/* Chatbot has its own immersive layout */}
              <Route path="/chatbot" element={<Chatbot />} />

              {/* All other routes with header/footer */}
              <Route path="*" element={<MainLayout />} />
            </Routes>
          </Router>
        </ThemeProvider>
      )}
    </>
  );
}

function MainLayout() {
  return (
    <>
      <Header />
      <ChatButton />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/creer" element={<CreatePost />} />
          <Route path="/article/:slug" element={<Article />} />
          <Route path="/evenements" element={<Events />} />
          <Route path="/evenement/:slug" element={<Event />} />
          <Route path="/economies/:type" element={<Economy />} />
          <Route path="/ressources" element={<Resources />} />
          <Route path="/entrepreneurs" element={<Entrepreneurs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/questionnaire" element={<Questionnaire />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/complete-profile" element={<CompleteProfile />} />
          <Route path="/auth/2fa" element={<TwoFactorVerify />} />
          <Route path="/compte" element={<Account />} />
          <Route path="/compte/2fa" element={<TwoFactorAuth />} />
          <Route path="/legal/:page" element={<Legal />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="container text-center">
        <h1 style={{ fontSize: '6rem', color: 'var(--color-primary)' }}>404</h1>
        <h2>Page non trouvée</h2>
        <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
          La page que vous recherchez n'existe pas.
        </p>
        <a href="/" className="btn btn--primary">Retour à l'accueil</a>
      </div>
    </section>
  );
}

export default App;
