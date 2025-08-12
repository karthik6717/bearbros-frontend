import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, Smartphone, Building2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import * as orderService from "../services/orderService";

const Payment = () => {
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData') || '{}');
  const orderTotal = checkoutData.orderTotal || 0;

  const formatPrice = (price: number) => `₹${price.toLocaleString()}`;

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'number') {
      // Format card number with spaces
      const formatted = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      setCardData({ ...cardData, [name]: formatted });
    } else if (name === 'expiry') {
      // Format expiry as MM/YY
      const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      setCardData({ ...cardData, [name]: formatted });
    } else {
      setCardData({ ...cardData, [name]: value });
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    // Prepare order payload
    const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData') || '{}');
    const orderItems = checkoutData.cartItems?.map((item: any) => ({
      productId: item.product.id,
      quantity: item.quantity
    })) || [];
    const orderPayload = {
      shippingAddress: `${checkoutData.formData.address}, ${checkoutData.formData.city}, ${checkoutData.formData.state}, ${checkoutData.formData.pincode}`,
      phoneNumber: checkoutData.formData.phone,
      orderItems
    };
    const res = await orderService.placeOrder(orderPayload);
    setLoading(false);
    if (res.success) {
      // Store order data for OrderSuccess page
      sessionStorage.setItem('orderData', JSON.stringify(res.data));
      // Optionally clear cart here if not handled by backend
      // clearCart();
      navigate('/order-success');
    } else {
      setError(res.error || 'Order placement failed');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Payment</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Methods */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="card">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Card
                    </TabsTrigger>
                    <TabsTrigger value="upi">
                      <Smartphone className="h-4 w-4 mr-2" />
                      UPI
                    </TabsTrigger>
                    <TabsTrigger value="netbanking">
                      <Building2 className="h-4 w-4 mr-2" />
                      Net Banking
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="card" className="mt-6">
                    <form onSubmit={handlePayment} className="space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          name="number"
                          placeholder="1234 5678 9012 3456"
                          value={cardData.number}
                          onChange={handleCardChange}
                          maxLength={19}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input
                          id="cardName"
                          name="name"
                          placeholder="John Doe"
                          value={cardData.name}
                          onChange={handleCardChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            name="expiry"
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={handleCardChange}
                            maxLength={5}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            name="cvv"
                            placeholder="123"
                            value={cardData.cvv}
                            onChange={handleCardChange}
                            maxLength={4}
                            required
                          />
                        </div>
                      </div>
                      {error && <div className="text-red-500 text-sm">{error}</div>}
                      <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? 'Processing...' : `Pay ${formatPrice(orderTotal)}`}
                      </Button>
                    </form>
                  </TabsContent>
                  
                  <TabsContent value="upi" className="mt-6">
                    <form onSubmit={handlePayment} className="space-y-4">
                      <div>
                        <Label htmlFor="upiId">UPI ID</Label>
                        <Input
                          id="upiId"
                          placeholder="user@paytm"
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full" size="lg">
                        Pay {formatPrice(orderTotal)}
                      </Button>
                    </form>
                  </TabsContent>
                  
                  <TabsContent value="netbanking" className="mt-6">
                    <form onSubmit={handlePayment} className="space-y-4">
                      <div>
                        <Label htmlFor="bank">Select Bank</Label>
                        <select className="w-full p-2 border border-border rounded-md" required>
                          <option value="">Choose your bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                        </select>
                      </div>
                      <Button type="submit" className="w-full" size="lg">
                        Pay {formatPrice(orderTotal)}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-3xl font-bold text-primary mb-2">
                    {formatPrice(orderTotal)}
                  </p>
                  <p className="text-muted-foreground">
                    Secure payment powered by Stripe (Demo)
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground space-y-2">
                  <p>🔒 Your payment information is secure and encrypted</p>
                  <p>📧 Order confirmation will be sent to your email</p>
                  <p>🚚 Free shipping on orders above ₹1500</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Payment;