import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [trackingData, setTrackingData] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    // Simulate tracking data
    const statuses = [
      { status: "Order Confirmed", completed: true, time: "2 hours ago", icon: CheckCircle },
      { status: "Processing", completed: true, time: "1 hour ago", icon: Package },
      { status: "Shipped", completed: Math.random() > 0.3, time: "30 mins ago", icon: Truck },
      { status: "Out for Delivery", completed: Math.random() > 0.7, time: "Pending", icon: Truck },
      { status: "Delivered", completed: false, time: "Pending", icon: MapPin },
    ];

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 3) + 1);

    setTrackingData({
      orderId,
      courier: "BlueDart Express",
      trackingNumber: "BD" + Math.random().toString().slice(2, 12),
      estimatedDelivery: deliveryDate.toLocaleDateString(),
      currentStatus: statuses.find(s => s.completed)?.status || "Order Confirmed",
      statuses,
      location: "Mumbai Distribution Center"
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Track Your Order</h1>
        
        <div className="max-w-2xl mx-auto">
          {/* Track Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Enter Order Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleTrack} className="space-y-4">
                <div>
                  <Label htmlFor="orderId">Order ID</Label>
                  <Input
                    id="orderId"
                    placeholder="Enter your order ID (e.g., BBR12345678)"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Track Order
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Tracking Results */}
          {trackingData && (
            <>
              {/* Order Summary */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Order Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Order ID</p>
                      <p className="font-semibold">{trackingData.orderId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Courier Partner</p>
                      <p className="font-semibold">{trackingData.courier}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tracking Number</p>
                      <p className="font-semibold">{trackingData.trackingNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                      <p className="font-semibold">{trackingData.estimatedDelivery}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                    <p className="text-sm text-muted-foreground">Current Status</p>
                    <p className="font-semibold text-primary">{trackingData.currentStatus}</p>
                    <p className="text-sm text-muted-foreground">Last updated: {trackingData.location}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Tracking Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {trackingData.statuses.map((status: any, index: number) => {
                      const Icon = status.icon;
                      return (
                        <div key={index} className="flex items-center gap-4">
                          <div className={`p-2 rounded-full ${
                            status.completed 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <p className={`font-semibold ${
                              status.completed ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {status.status}
                            </p>
                            <p className="text-sm text-muted-foreground">{status.time}</p>
                          </div>
                          {status.completed && (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                          {!status.completed && index === trackingData.statuses.findIndex((s: any) => !s.completed) && (
                            <Clock className="h-5 w-5 text-primary" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {/* Demo Notice */}
          <Card className="mt-8 border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <p className="text-sm text-orange-800">
                <strong>Demo Mode:</strong> This is a simulated tracking system. In a real application, 
                this would connect to actual courier APIs to provide real-time tracking information.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrackOrder;