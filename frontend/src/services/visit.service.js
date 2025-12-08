import api from './api';

const visitService = {
    // Track a page visit
    trackVisit: async (page) => {
        try {
            // Get or create visitor ID from localStorage
            let visitorId = localStorage.getItem('mbg_visitor_id');

            const response = await api.post('/visits/track', {
                page,
                visitorId,
                referrer: document.referrer
            });

            // Store visitor ID for future visits
            if (response.data.visitorId) {
                localStorage.setItem('mbg_visitor_id', response.data.visitorId);
            }

            return response.data;
        } catch (error) {
            // Silent fail - don't break the site for tracking
            console.error('Visit tracking failed:', error.message);
            return { success: true };
        }
    },

    // Get visitor stats (admin only)
    getStats: async () => {
        const response = await api.get('/visits/stats');
        return response.data;
    }
};

export default visitService;
