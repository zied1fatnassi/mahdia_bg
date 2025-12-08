import api from './api';

const questionnaireService = {
    getAll: async (params) => {
        const response = await api.get('/questionnaires', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/questionnaires/${id}`);
        return response.data;
    },

    create: async (questionnaireData) => {
        const response = await api.post('/questionnaires', questionnaireData);
        return response.data;
    },

    update: async (id, questionnaireData) => {
        const response = await api.put(`/questionnaires/${id}`, questionnaireData);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/questionnaires/${id}`);
        return response.data;
    },

    submitResponse: async (id, responseData) => {
        const response = await api.post(`/questionnaires/${id}/responses`, responseData);
        return response.data;
    },

    getResponses: async (id) => {
        const response = await api.get(`/questionnaires/${id}/responses`);
        return response.data;
    }
};

export default questionnaireService;
