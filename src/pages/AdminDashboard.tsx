import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import * as productService from "../services/productService";
import * as orderService from "../services/orderService";
import ProtectedRoute from "../components/ProtectedRoute";

const AdminDashboard = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Product form state
  const [form, setForm] = useState<any>({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "",
    stock: "",
    sizes: [],
    colors: [],
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Add state for each image file
  const [imageFiles, setImageFiles] = useState<{[key: string]: File | null}>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [prodRes, orderRes] = await Promise.all([
      productService.getAllProducts(),
      orderService.getUserOrders() // For admin, this should be getAllOrders if available
    ]);
    if (prodRes.success) setProducts(Array.isArray(prodRes.data) ? prodRes.data : []);
    if (orderRes.success) setOrders(Array.isArray(orderRes.data) ? orderRes.data : []);
    setError(prodRes.error || orderRes.error || null);
    setLoading(false);
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (name: string, value: string) => {
    setForm((prev: any) => {
      const arr = prev[name] || [];
      return {
        ...prev,
        [name]: arr.includes(value) ? arr.filter((v: string) => v !== value) : [...arr, value],
      };
    });
  };

  const handleProductSubmit = async (e: any) => {
    e.preventDefault();
    setError(null); setSuccess(null);
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
    let res;
    if (editingId) {
      res = await productService.updateProduct(editingId, payload);
    } else {
      res = await productService.createProduct(payload);
    }
    if (res.success) {
      setSuccess(res.message);
      setForm({ name: "", description: "", price: "", imageUrl: "", category: "", stock: "", sizes: [], colors: [] });
      setEditingId(null);
      fetchData();
    } else {
      setError(res.error || res.message);
    }
  };

  const handleEdit = (product: any) => {
    setForm({ ...product, price: product.price.toString(), stock: product.stock.toString() });
    setEditingId(product.id);
  };

  const handleDelete = async (id: number) => {
    setError(null); setSuccess(null);
    const res = await productService.deleteProduct(id);
    if (res.success) {
      setSuccess(res.message);
      fetchData();
    } else {
      setError(res.error || res.message);
    }
  };

  const handleImageUpload = async (productId: number, type: string) => {
    const file = imageFiles[`${productId}-${type}`];
    if (!file) return;
    setError(null); setSuccess(null);
    const res = await productService.uploadProductImage(productId, file, type);
    if (res.success) {
      setSuccess(res.message);
      setImageFiles(prev => ({ ...prev, [`${productId}-${type}`]: null }));
      fetchData();
    } else {
      setError(res.error || res.message);
    }
  };

  return (
    <ProtectedRoute adminOnly>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-premium py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Admin Dashboard</h1>
          {loading ? (
            <div className="text-center py-16">Loading...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-16">{error}</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Management */}
              <div>
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>{editingId ? "Edit Product" : "Add Product"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleProductSubmit} className="space-y-4">
                      <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                      <textarea name="description" placeholder="Description" value={form.description} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                      <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                      <input type="text" name="category" placeholder="Category" value={form.category} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                      <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                      <div>
                        <label>Sizes:</label>
                        {["S", "M", "L", "XL"].map(size => (
                          <label key={size} className="ml-2">
                            <input type="checkbox" checked={form.sizes.includes(size)} onChange={() => handleMultiSelect("sizes", size)} /> {size}
                          </label>
                        ))}
                      </div>
                      <div>
                        <label>Colors:</label>
                        {["Red", "Blue", "Black", "White", "Grey", "Pink", "Brown"].map(color => (
                          <label key={color} className="ml-2">
                            <input type="checkbox" checked={form.colors.includes(color)} onChange={() => handleMultiSelect("colors", color)} /> {color}
                          </label>
                        ))}
                      </div>
                      <Button type="submit" className="w-full">{editingId ? "Update" : "Add"} Product</Button>
                      {success && <div className="text-green-600 text-sm mt-2">{success}</div>}
                      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
                    </form>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Products</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {products.map(product => (
                        <li key={product.id} className="border rounded p-2 flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <span>{product.name} (₹{product.price})</span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" onClick={() => handleEdit(product)}>Edit</Button>
                              <Button size="sm" variant="destructive" onClick={() => handleDelete(product.id)}>Delete</Button>
                            </div>
                          </div>
                          {/* Image uploaders for front, back, side */}
                          <div className="flex flex-wrap gap-2 items-center mt-2">
                            {['front', 'back', 'side'].map(type => (
                              <div key={type} className="flex flex-col items-center">
                                <label className="text-xs mb-1 capitalize">{type} image</label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={e => setImageFiles(prev => ({ ...prev, [`${product.id}-${type}`]: e.target.files?.[0] || null }))}
                                />
                                <Button size="sm" className="mt-1" onClick={() => handleImageUpload(product.id, type)}>
                                  Upload {type}
                                </Button>
                                {/* Show preview if available */}
                                {product[`image${type.charAt(0).toUpperCase() + type.slice(1)}Url`] && (
                                  <img
                                    src={`http://localhost:8082/api/admin/image/${product[`image${type.charAt(0).toUpperCase() + type.slice(1)}Url`].split('/').pop()}`}
                                    alt={`${product.name} ${type}`}
                                    className="w-16 h-16 object-cover mt-1 border rounded"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              {/* Order Management */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Orders</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {orders.map(order => (
                        <li key={order.id} className="border rounded p-2">
                          <div className="flex justify-between">
                            <span>Order #{order.orderNumber}</span>
                            <span>Status: {order.status}</span>
                          </div>
                          <div>Total: ₹{order.totalAmount}</div>
                          <div>Shipping: {order.shippingAddress}</div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default AdminDashboard; 