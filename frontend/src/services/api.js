// API Configuration and Base Functions
// Backend_blog-main runs on port 5000
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getToken = () => {
  const user = localStorage.getItem('mbg_user');
  if (user) {
    try {
      const parsed = JSON.parse(user);
      console.log('Getting token from localStorage:', parsed);
      // Token could be at different paths depending on response structure
      const token = parsed.token || parsed.data?.token;
      console.log('Extracted token:', token ? 'Token found' : 'No token found');
      return token;
    } catch (err) {
      console.error('Error parsing user data:', err);
      return null;
    }
  }
  console.log('No user data in localStorage');
  return null;
};

// Get temp token for questionnaire completion
const getTempToken = () => {
  const tempData = localStorage.getItem('mbg_temp_user');
  if (tempData) {
    const parsed = JSON.parse(tempData);
    return parsed.tempToken;
  }
  return null;
};

// Base fetch wrapper with error handling
const request = async (endpoint, options = {}) => {
  const token = options.useTempToken ? getTempToken() : getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  // Remove custom properties not meant for fetch
  delete config.useTempToken;

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'An error occurred');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// API methods
export const api = {
  get: (endpoint) => request(endpoint, { method: 'GET' }),
  
  post: (endpoint, body, options = {}) => request(endpoint, {
    method: 'POST',
    body: JSON.stringify(body),
    ...options,
  }),
  
  put: (endpoint, body) => request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(body),
  }),
  
  delete: (endpoint) => request(endpoint, { method: 'DELETE' }),
};

export { getTempToken };
export default api;
