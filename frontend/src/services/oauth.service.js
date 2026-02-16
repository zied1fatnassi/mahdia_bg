import api from './api';

// Full API URL for direct navigation (OAuth redirects)
const OAUTH_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/auth';

// OAuth login URLs (used for direct window navigation, not api wrapper)
export const getGoogleLoginUrl = () => `${OAUTH_URL}/google`;
export const getMicrosoftLoginUrl = () => `${OAUTH_URL}/microsoft`;

// 2FA Management - use relative paths since api wrapper adds base URL
export const enable2FA = async () => {
  const response = await api.post('/auth/2fa/enable');
  return response;
};

export const verifySetup2FA = async (token) => {
  const response = await api.post('/auth/2fa/verify-setup', { token });
  return response;
};

export const disable2FA = async (password, token) => {
  const response = await api.post('/auth/2fa/disable', { password, token });
  return response;
};

export const verify2FA = async (email, token) => {
  const response = await api.post('/auth/2fa/verify', { email, token });
  return response;
};

export const generateBackupCodes = async (password) => {
  const response = await api.post('/auth/2fa/backup-codes', { password });
  return response;
};

export const useBackupCode = async (email, backupCode) => {
  const response = await api.post('/auth/2fa/use-backup-code', { email, backupCode });
  return response;
};

export default {
  getGoogleLoginUrl,
  getMicrosoftLoginUrl,
  enable2FA,
  verifySetup2FA,
  disable2FA,
  verify2FA,
  generateBackupCodes,
  useBackupCode
};
