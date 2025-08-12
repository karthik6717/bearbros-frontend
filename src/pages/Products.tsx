import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Filter, Grid, List } from "lucide-react";
import * as productService from "../services/productService";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/components/ui/use-toast";

const Products = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const [fitFilter, setFitFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    setLoading(true);
    productService.getAllProducts().then(res => {
      if (res.success) {
        setProducts(res.data);
        setFilteredProducts(res.data);
        setError(null);
      } else {
        setError(res.error || "Failed to load products");
      }
      setLoading(false);
    });
  }, []);

  const handleSort = (value: string) => {
    setSortBy(value);
    let sorted = [...filteredProducts];
    switch (value) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        // No-op or implement other sorts
        break;
    }
    setFilteredProducts(sorted);
  };

  const handleFitFilter = (fit: string) => {
    setFitFilter(fit);
    if (fit === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(product => product.sizes?.includes(fit)));
    }
  };

  const handleQuickView = (id: string) => {
    // Implement quick view modal if needed
  };

  const handleAddToWishlist = (id: string) => {
    // Implement wishlist integration
  };

  const handleAddToCart = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      addToCart(product, "", 1); // You can enhance to select size
      toast({ title: "Added to cart!", description: `${product.name} added to your cart.` });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">All Products</h1>
          <p className="text-muted-foreground">
            Discover our complete collection of premium t-shirts
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 p-4 bg-muted rounded-lg">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant={fitFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFitFilter("all")}
              >
                All Sizes
              </Button>
              <Button
                variant={fitFilter === "S" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFitFilter("S")}
              >
                S
              </Button>
              <Button
                variant={fitFilter === "M" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFitFilter("M")}
              >
                M
              </Button>
              <Button
                variant={fitFilter === "L" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFitFilter("L")}
              >
                L
              </Button>
              <Button
                variant={fitFilter === "XL" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFitFilter("XL")}
              >
                XL
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Select value={sortBy} onValueChange={handleSort}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex border border-border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        {fitFilter !== "all" && (
          <div className="mb-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Active filters:</span>
              <Badge variant="secondary" className="gap-2">
                {fitFilter} Size
                <button onClick={() => handleFitFilter("all")} className="text-xs hover:text-foreground">
                  ×
                </button>
              </Badge>
            </div>
          </div>
        )}
        {loading ? (
          <div className="text-center py-16">Loading products...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-16">{error}</div>
        ) : (
          <>
            <div className={`grid gap-8 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  images={{
                    front: product.imageFrontUrl || '',
                    back: product.imageBackUrl || '',
                    side: product.imageSideUrl || '',
                  }}
                  fit={product.fit}
                  colors={product.colors}
                  isNew={product.isNew}
                  isSale={!!product.originalPrice}
                  onQuickView={handleQuickView}
                  onAddToWishlist={handleAddToWishlist}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Products;