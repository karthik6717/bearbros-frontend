import api from './api';

export async function placeOrder(order: any) {
  try {
    const res = await api.post('/api/orders', order);
    return { success: true, data: res.data, message: 'Order placed successfully' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Order placement failed' };
  }
}

export async function getUserOrders() {
  try {
    const res = await api.get('/api/orders');
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
} 