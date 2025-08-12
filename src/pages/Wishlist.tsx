import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import * as wishlistService from "../services/wishlistService";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    setLoading(true);
    const res = await wishlistService.getWishlist();
    if (res.success) {
      setWishlist(res.data);
      setError(null);
    } else {
      setError(res.error || "Failed to load wishlist");
    }
    setLoading(false);
  };

  const removeFromWishlist = async (productId: number) => {
    const res = await wishlistService.removeFromWishlist(productId);
    if (res.success) {
      fetchWishlist();
    } else {
      setError(res.error || "Failed to remove from wishlist");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-premium py-8">
          <div className="text-center py-16">Loading wishlist...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-premium py-8">
          <div className="text-center text-red-500 py-16">{error}</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container-premium py-8">
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-4">Your wishlist is empty</h1>
            <p className="text-muted-foreground mb-8">Save your favorite items to shop later</p>
            <Link to="/products">
              <Button>Browse Products</Button>
            </Link>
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">My Wishlist</h1>
          <p className="text-muted-foreground">
            {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} in your wishlist
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlist.map((item) => (
            <ProductCard
              key={item.product.id}
              id={item.product.id}
              name={item.product.name}
              price={item.product.price}
              originalPrice={item.product.originalPrice}
              images={{ front: item.product.imageUrl }}
              fit={item.product.fit}
              colors={item.product.colors}
              isNew={item.product.isNew}
              isSale={!!item.product.originalPrice}
              onRemove={() => removeFromWishlist(item.product.id)}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;