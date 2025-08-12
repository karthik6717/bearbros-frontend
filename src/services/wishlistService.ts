import api from './api';

export async function getWishlist() {
  try {
    const res = await api.get('/api/wishlist');
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
}

export async function addToWishlist(productId: number) {
  try {
    const res = await api.post('/api/wishlist/add', null, { params: { productId } });
    return { success: true, data: res.data, message: 'Added to wishlist' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Add to wishlist failed' };
  }
}

export async function removeFromWishlist(productId: number) {
  try {
    const res = await api.delete('/api/wishlist/remove', { params: { productId } });
    return { success: true, data: res.data, message: 'Removed from wishlist' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Remove from wishlist failed' };
  }
}

export async function isInWishlist(productId: number) {
  try {
    const res = await api.get('/api/wishlist/check', { params: { productId } });
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
} 