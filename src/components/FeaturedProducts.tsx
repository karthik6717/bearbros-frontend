import { getFeaturedProducts } from "@/data/products";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedProducts = () => {
  const featuredProducts = getFeaturedProducts();

  const handleQuickView = (id: string) => {
    console.log("Quick view product:", id);
    // TODO: Implement quick view modal
  };

  const handleAddToWishlist = (id: string) => {
    console.log("Add to wishlist:", id);
    // TODO: Implement wishlist functionality
  };

  return (
    <section className="py-20 bg-background">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our hand-picked selection of premium t-shirts, each designed with 
            meticulous attention to detail and crafted from the finest materials.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              images={product.images}
              fit={product.fit}
              colors={product.colors}
              isNew={product.isNew}
              isSale={!!product.originalPrice}
              onQuickView={handleQuickView}
              onAddToWishlist={handleAddToWishlist}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/products">
            <Button size="lg" className="btn-primary group">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Brand Promise */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">220+</span>
            </div>
            <h3 className="font-semibold mb-2">Premium GSM</h3>
            <p className="text-muted-foreground">
              High-quality cotton with superior weight and feel
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="font-semibold mb-2">Perfect Fits</h3>
            <p className="text-muted-foreground">
              Choose between Regular and Oversized fits for your style
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">100%</span>
            </div>
            <h3 className="font-semibold mb-2">Quality Promise</h3>
            <p className="text-muted-foreground">
              Every product maintains our premium standards
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;