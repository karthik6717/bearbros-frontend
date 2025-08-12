import api from './api';

export async function getAllProducts() {
  try {
    const res = await api.get('/api/products');
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
}

export async function getProductById(id: number) {
  try {
    const res = await api.get(`/api/products/${id}`);
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
}

export async function filterProducts(params: any) {
  try {
    const res = await api.get('/api/products/filter/advanced', { params });
    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message };
  }
}

export async function createProduct(product: any) {
  try {
    const res = await api.post('/api/admin/products', product);
    return { success: true, data: res.data, message: 'Product created successfully' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Product creation failed' };
  }
}

export async function updateProduct(id: number, product: any) {
  try {
    const res = await api.put(`/api/admin/products/${id}`, product);
    return { success: true, data: res.data, message: 'Product updated successfully' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Product update failed' };
  }
}

export async function deleteProduct(id: number) {
  try {
    const res = await api.delete(`/api/admin/products/${id}`);
    return { success: true, data: res.data, message: 'Product deleted successfully' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Product deletion failed' };
  }
}

export async function uploadProductImage(productId: number, file: File, type: string) {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('productId', String(productId));
    formData.append('type', type);
    const res = await api.post('/api/admin/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return { success: true, data: res.data, message: 'Image uploaded successfully' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.error || error.message, message: 'Image upload failed' };
  }
} 