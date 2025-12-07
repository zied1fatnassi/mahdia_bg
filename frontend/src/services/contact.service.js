import api from './api';

export const contactService = {
  // Send contact message
  sendMessage: async (messageData) => {
    return api.post('/contact', messageData);
  },
};

export default contactService;
