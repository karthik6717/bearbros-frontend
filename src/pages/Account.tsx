import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Package, Heart, Settings } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import * as orderService from "../services/orderService";

const Account = () => {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const [loginForm, setLoginForm] = useState({ phoneNumber: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", phoneNumber: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  // Fetch user orders on mount if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setOrdersLoading(true);
      orderService.getUserOrders().then(res => {
        if (res.success) {
          setOrders(Array.isArray(res.data) ? res.data : []);
          setOrdersError(null);
        } else {
          setOrdersError(res.error || "Failed to load orders");
        }
        setOrdersLoading(false);
      });
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null); setSuccess(null);
    const res = await login(loginForm.phoneNumber, loginForm.password);
    setLoading(false);
    if (res.success) setSuccess(res.message);
    else setError(res.error || res.message);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null); setSuccess(null);
    const res = await register(signupForm.name, signupForm.phoneNumber, signupForm.password);
    setLoading(false);
    if (res.success) setSuccess(res.message);
    else setError(res.error || res.message);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-premium py-8">
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-bold text-foreground mb-8 text-center">Account</h1>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <Card>
                  <CardHeader>
                    <CardTitle>Welcome back</CardTitle>
                    <CardDescription>Sign in to your account</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <Label htmlFor="phoneNumber">Mobile Number</Label>
                        <Input
                          id="phoneNumber"
                          type="text"
                          placeholder="Enter your mobile number"
                          value={loginForm.phoneNumber}
                          onChange={(e) => setLoginForm({ ...loginForm, phoneNumber: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                          required
                        />
                      </div>
                      {error && <div className="text-red-500 text-sm">{error}</div>}
                      {success && <div className="text-green-600 text-sm">{success}</div>}
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Signing In..." : "Sign In"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="signup">
                <Card>
                  <CardHeader>
                    <CardTitle>Create account</CardTitle>
                    <CardDescription>Join BearBro's Co. today</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={signupForm.name}
                          onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="signup-phone">Mobile Number</Label>
                        <Input
                          id="signup-phone"
                          type="text"
                          placeholder="Enter your mobile number"
                          value={signupForm.phoneNumber}
                          onChange={(e) => setSignupForm({ ...signupForm, phoneNumber: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="Create a password"
                          value={signupForm.password}
                          onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                          required
                        />
                      </div>
                      {error && <div className="text-red-500 text-sm">{error}</div>}
                      {success && <div className="text-green-600 text-sm">{success}</div>}
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Creating Account..." : "Create Account"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{user?.name || user?.phoneNumber}</h3>
                    <p className="text-sm text-muted-foreground">{user?.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <nav className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Order History
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Heart className="h-4 w-4 mr-2" />
                Wishlist
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={logout}
              >
                Sign Out
              </Button>
            </nav>
          </div>
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
                <CardDescription>Your recent purchases</CardDescription>
              </CardHeader>
              <CardContent>
                {ordersLoading ? (
                  <div className="text-center py-8">Loading orders...</div>
                ) : ordersError ? (
                  <div className="text-center text-red-500 py-8">{ordersError}</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
                    <p className="text-muted-foreground mb-4">Start shopping to see your orders here</p>
                    <Button>Browse Products</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <span className="font-semibold">Order #{order.orderNumber}</span>
                            <span className="ml-4 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">{order.status}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">Total: ₹{order.totalAmount}</div>
                        <div className="text-xs text-muted-foreground">Shipping: {order.shippingAddress}</div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;