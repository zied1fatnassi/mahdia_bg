import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Shield, Key } from 'lucide-react';
import { verify2FA, useBackupCode } from '../services/oauth.service';

export default function TwoFactorVerify() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email');
  
  const [code, setCode] = useState('');
  const [useBackup, setUseBackup] = useState(false);
  const [backupCode, setBackupCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate('/auth');
    }
  }, [email, navigate]);

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Session expirée. Veuillez vous reconnecter.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const data = await verify2FA(email, code);
      
      // Store token and user
      localStorage.setItem('mbg_user', JSON.stringify({
        token: data.token,
        user: data.user
      }));
      
      // Redirect based on role
      const isAdmin = data.user.role === 'superadmin' || data.user.role === 'admin' || 
                     data.user.role === 'analyst' || data.user.role === 'moderator';
      
      setTimeout(() => {
        if (isAdmin) {
          navigate('/admin');
        } else {
          navigate('/compte');
        }
        window.location.reload();
      }, 500);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Code de vérification invalide');
    } finally {
      setLoading(false);
    }
  };

  const handleUseBackupCode = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Session expirée. Veuillez vous reconnecter.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const data = await useBackupCode(email, backupCode);
      
      // Store token and user
      localStorage.setItem('mbg_user', JSON.stringify({
        token: data.token,
        user: data.user
      }));
      
      // Show warning if low on backup codes
      if (data.remainingBackupCodes <= 2) {
        alert(`Attention: Il vous reste seulement ${data.remainingBackupCodes} code(s) de secours. Générez-en de nouveaux dans les paramètres de votre compte.`);
      }
      
      // Redirect based on role
      const isAdmin = data.user.role === 'superadmin' || data.user.role === 'admin' || 
                     data.user.role === 'analyst' || data.user.role === 'moderator';
      
      setTimeout(() => {
        if (isAdmin) {
          navigate('/admin');
        } else {
          navigate('/compte');
        }
        window.location.reload();
      }, 500);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Code de secours invalide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-center mb-2">Authentification à deux facteurs</h1>
          <p className="text-gray-600 text-center mb-8">
            Entrez le code de votre application d'authentification
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {!useBackup ? (
            <form onSubmit={handleVerify2FA}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code de vérification
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-widest font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Le code change toutes les 30 secondes
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || code.length !== 6}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                {loading ? 'Vérification...' : 'Vérifier'}
              </button>

              <button
                type="button"
                onClick={() => setUseBackup(true)}
                className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Utiliser un code de secours
              </button>
            </form>
          ) : (
            <form onSubmit={handleUseBackupCode}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code de secours
                </label>
                <input
                  type="text"
                  value={backupCode}
                  onChange={(e) => setBackupCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8))}
                  placeholder="ABC12345"
                  maxLength={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-xl tracking-wider font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Chaque code ne peut être utilisé qu'une seule fois
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || backupCode.length !== 8}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                {loading ? 'Vérification...' : 'Utiliser le code de secours'}
              </button>

              <button
                type="button"
                onClick={() => setUseBackup(false)}
                className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Retour au code 2FA
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600 mb-2">Vous n'avez pas accès à vos codes ?</p>
            <button
              onClick={() => navigate('/auth')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Retour à la connexion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
