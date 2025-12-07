import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Copy, Check, Key, Download } from 'lucide-react';
import { enable2FA, verifySetup2FA, disable2FA, generateBackupCodes } from '../services/oauth.service';

export default function TwoFactorAuth() {
  const navigate = useNavigate();
  const [step, setStep] = useState('initial'); // initial, setup, verify, complete
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [password, setPassword] = useState('');
  const [disableCode, setDisableCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [copiedCodes, setCopiedCodes] = useState(false);

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('mbg_user') || '{}');
  const is2FAEnabled = user?.user?.twoFactorEnabled || false;

  const handleEnable2FA = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await enable2FA();
      setQrCode(data.qrCode);
      setSecret(data.secret);
      setStep('setup');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'activation de 2FA');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySetup = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const data = await verifySetup2FA(verificationCode);
      setBackupCodes(data.backupCodes);
      setSuccess(data.message);
      setStep('complete');
      
      // Update user in localStorage
      const storedUser = JSON.parse(localStorage.getItem('mbg_user') || '{}');
      if (storedUser.user) {
        storedUser.user.twoFactorEnabled = true;
        localStorage.setItem('mbg_user', JSON.stringify(storedUser));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Code de vérification invalide');
    } finally {
      setLoading(false);
    }
  };

  const handleDisable2FA = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const data = await disable2FA(password, disableCode);
      setSuccess(data.message);
      
      // Update user in localStorage
      const storedUser = JSON.parse(localStorage.getItem('mbg_user') || '{}');
      if (storedUser.user) {
        storedUser.user.twoFactorEnabled = false;
        localStorage.setItem('mbg_user', JSON.stringify(storedUser));
      }
      
      setTimeout(() => navigate('/account'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la désactivation de 2FA');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateBackupCodes = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const data = await generateBackupCodes(password);
      setBackupCodes(data.backupCodes);
      setSuccess(data.message);
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la génération des codes');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'secret') {
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    } else if (type === 'codes') {
      setCopiedCodes(true);
      setTimeout(() => setCopiedCodes(false), 2000);
    }
  };

  const downloadBackupCodes = () => {
    const text = backupCodes.join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mahdia-bluegreen-backup-codes.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold">Authentification à deux facteurs</h1>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
              {success}
            </div>
          )}

          {/* Initial State */}
          {step === 'initial' && !is2FAEnabled && (
            <div>
              <div className="mb-6">
                <p className="text-gray-600 mb-4">
                  L'authentification à deux facteurs ajoute une couche de sécurité supplémentaire à votre compte.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Protège votre compte même si votre mot de passe est compromis</li>
                  <li>Utilisez une application d'authentification comme Google Authenticator ou Microsoft Authenticator</li>
                  <li>Recevez des codes de secours à usage unique</li>
                </ul>
              </div>
              <button
                onClick={handleEnable2FA}
                disabled={loading}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? 'Chargement...' : 'Activer 2FA'}
              </button>
            </div>
          )}

          {/* Setup Step - Show QR Code */}
          {step === 'setup' && (
            <div>
              <h2 className="text-xl font-semibold mb-4">1. Scannez le code QR</h2>
              <p className="text-gray-600 mb-4">
                Utilisez votre application d'authentification pour scanner ce code QR :
              </p>
              <div className="flex justify-center mb-6">
                <img src={qrCode} alt="QR Code 2FA" className="border-2 border-gray-200 rounded-lg p-4" />
              </div>

              <h3 className="text-lg font-semibold mb-2">Ou entrez manuellement cette clé :</h3>
              <div className="flex items-center gap-2 mb-6">
                <code className="flex-1 bg-gray-100 px-4 py-2 rounded font-mono text-sm break-all">
                  {secret}
                </code>
                <button
                  onClick={() => copyToClipboard(secret, 'secret')}
                  className="p-2 text-gray-600 hover:text-gray-800 transition"
                  title="Copier"
                >
                  {copiedSecret ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>

              <h3 className="text-lg font-semibold mb-2">2. Entrez le code de vérification</h3>
              <form onSubmit={handleVerifySetup}>
                <input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 text-center text-2xl tracking-widest font-mono"
                  required
                />
                <button
                  type="submit"
                  disabled={loading || verificationCode.length !== 6}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {loading ? 'Vérification...' : 'Vérifier et activer'}
                </button>
              </form>
            </div>
          )}

          {/* Complete Step - Show Backup Codes */}
          {step === 'complete' && backupCodes.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-green-600">✓ 2FA activé avec succès!</h2>
              <p className="text-gray-600 mb-4">
                Conservez ces codes de secours dans un endroit sûr. Chaque code ne peut être utilisé qu'une seule fois.
              </p>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-2">
                  {backupCodes.map((code, index) => (
                    <code key={index} className="font-mono text-sm bg-white px-3 py-2 rounded border">
                      {code}
                    </code>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => copyToClipboard(backupCodes.join('\n'), 'codes')}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  {copiedCodes ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  {copiedCodes ? 'Copié!' : 'Copier'}
                </button>
                <button
                  onClick={downloadBackupCodes}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <Download className="w-4 h-4" />
                  Télécharger
                </button>
              </div>

              <button
                onClick={() => navigate('/account')}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Retour au compte
              </button>
            </div>
          )}

          {/* 2FA Already Enabled */}
          {step === 'initial' && is2FAEnabled && (
            <div>
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                ✓ L'authentification à deux facteurs est activée
              </div>

              {/* Generate New Backup Codes */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Générer de nouveaux codes de secours</h2>
                <p className="text-gray-600 mb-4">
                  Si vous avez perdu vos codes de secours ou les avez tous utilisés, générez-en de nouveaux.
                </p>
                <form onSubmit={handleGenerateBackupCodes}>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Votre mot de passe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {loading ? 'Génération...' : 'Générer nouveaux codes'}
                  </button>
                </form>

                {backupCodes.length > 0 && (
                  <div className="mt-6">
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="grid grid-cols-2 gap-2">
                        {backupCodes.map((code, index) => (
                          <code key={index} className="font-mono text-sm bg-white px-3 py-2 rounded border">
                            {code}
                          </code>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => copyToClipboard(backupCodes.join('\n'), 'codes')}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                      >
                        {copiedCodes ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        {copiedCodes ? 'Copié!' : 'Copier'}
                      </button>
                      <button
                        onClick={downloadBackupCodes}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                      >
                        <Download className="w-4 h-4" />
                        Télécharger
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Disable 2FA */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-semibold mb-4 text-red-600">Désactiver 2FA</h2>
                <p className="text-gray-600 mb-4">
                  Désactiver 2FA réduira la sécurité de votre compte.
                </p>
                <form onSubmit={handleDisable2FA}>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Votre mot de passe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
                    required
                  />
                  <input
                    type="text"
                    value={disableCode}
                    onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Code 2FA"
                    maxLength={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 font-mono"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
                  >
                    {loading ? 'Désactivation...' : 'Désactiver 2FA'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
