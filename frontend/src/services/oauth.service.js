import api from './api';

const API_URL = 'http://localhost:5000/api/auth';

// OAuth login URLs
export const getGoogleLoginUrl = () => `${API_URL}/google`;
export const getMicrosoftLoginUrl = () => `${API_URL}/microsoft`;

// 2FA Management
export const enable2FA = async () => {
  const response = await api.get(`${API_URL}/2fa/enable`);
  return response.data;
};

export const verifySetup2FA = async (token) => {
  const response = await api.post(`${API_URL}/2fa/verify-setup`, { token });
  return response.data;
};

export const disable2FA = async (password, token) => {
  const response = await api.post(`${API_URL}/2fa/disable`, { password, token });
  return response.data;
};

export const verify2FA = async (email, token) => {
  const response = await api.post(`${API_URL}/2fa/verify`, { email, token });
  return response.data;
};

export const generateBackupCodes = async (password) => {
  const response = await api.post(`${API_URL}/2fa/backup-codes`, { password });
  return response.data;
};

export const useBackupCode = async (email, backupCode) => {
  const response = await api.post(`${API_URL}/2fa/use-backup-code`, { email, backupCode });
  return response.data;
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
