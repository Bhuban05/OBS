import api from './api';

export const khaltiService = {
  async initiatePayment(orderId) {
    const response = await api.post('/khalti/initiate', { orderId });
    return response.data;
  },

  async verifyPayment(pidx) {
    const response = await api.post('/khalti/verify', { pidx });
    return response.data;
  },
};
