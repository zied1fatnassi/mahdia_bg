import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      // Handle OAuth error
      let errorMessage = 'Erreur d\'authentification';

      switch (error) {
        case 'google_auth_failed':
          errorMessage = 'Échec de l\'authentification Google';
          break;
        case 'microsoft_auth_failed':
          errorMessage = 'Échec de l\'authentification Microsoft';
          break;
        case 'token_generation_failed':
          errorMessage = 'Erreur de génération du token';
          break;
        default:
          errorMessage = error;
      }

      alert(errorMessage);
      navigate('/auth');
      return;
    }

    if (token) {
      // Fetch user info with the token
      fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            // Store token and user info FIRST
            const userData = {
              token: token,
              user: data.data
            };
            localStorage.setItem('mbg_user', JSON.stringify(userData));

            // Redirect based on role
            const isAdmin = data.data.role === 'superadmin' || data.data.role === 'admin' ||
              data.data.role === 'analyst' || data.data.role === 'moderator';

            if (isAdmin) {
              window.location.href = '/admin';
            } else {
              window.location.href = '/compte';
            }
          } else {
            throw new Error(data.message || 'Failed to fetch user info');
          }
        })
        .catch(err => {
          console.error('Error:', err);
          alert('Erreur lors de la récupération des informations utilisateur');
          navigate('/auth');
        });
    } else {
      navigate('/auth');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex-center">
      <div className="text-center">
        <div className="spinner" style={{ margin: '0 auto', marginBottom: '1rem' }}></div>
        <p style={{ color: 'var(--text-secondary)' }}>Authentification en cours...</p>
      </div>
    </div>
  );
}


