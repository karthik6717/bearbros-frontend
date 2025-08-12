import api from './api';

export async function getCart() {
  try {
    const res = await api.get('/api/cart');
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
}

export async function addToCart(productId: number, quantity: number = 1) {
  try {
    const res = await api.post('/api/cart/add', null, { params: { productId, quantity } });
    return { success: true, data: res.data, message: 'Added to cart' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Add to cart failed' };
  }
}

export async function updateCartItem(productId: number, quantity: number) {
  try {
    const res = await api.put('/api/cart/update', null, { params: { productId, quantity } });
    return { success: true, data: res.data, message: 'Cart updated' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Update cart failed' };
  }
}

export async function removeFromCart(productId: number) {
  try {
    const res = await api.delete('/api/cart/remove', { params: { productId } });
    return { success: true, data: res.data, message: 'Removed from cart' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Remove from cart failed' };
  }
}

export async function clearCart() {
  try {
    const res = await api.delete('/api/cart/clear');
    return { success: true, data: res.data, message: 'Cart cleared' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Clear cart failed' };
  }
} 