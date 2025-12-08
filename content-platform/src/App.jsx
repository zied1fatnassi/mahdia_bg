import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ArticleList from './pages/ArticleList';
import EventList from './pages/EventList';
import ResourceList from './pages/ResourceList';

import ArticleDetail from './pages/ArticleDetail';
import EventDetail from './pages/EventDetail';
import ResourceDetail from './pages/ResourceDetail';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

import UserDashboard from './pages/UserDashboard';
import QuestionnaireList from './pages/QuestionnaireList';
import QuestionnaireBuilder from './pages/QuestionnaireBuilder';
import ResponseView from './pages/ResponseView';
import AdminDashboard from './pages/AdminDashboard'; // Added import
import { AuthProvider } from './context/AuthContext'; // Added import
import ProtectedRoute from './components/ProtectedRoute'; // Added import

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/articles" element={<ArticleList />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/events" element={<EventList />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/resources" element={<ResourceList />} />
              <Route path="/resources/:id" element={<ResourceDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/questionnaires" element={
                <ProtectedRoute>
                  <QuestionnaireList />
                </ProtectedRoute>
              } />
              <Route path="/questionnaires/new" element={
                <ProtectedRoute>
                  <QuestionnaireBuilder />
                </ProtectedRoute>
              } />
              <Route path="/questionnaires/:id/edit" element={
                <ProtectedRoute>
                  <QuestionnaireBuilder />
                </ProtectedRoute>
              } />
              <Route path="/questionnaires/:id/responses" element={
                <ProtectedRoute>
                  <ResponseView />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
