import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search as SearchIcon } from "lucide-react";
import { products } from "@/data/products";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.theme && product.theme.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: searchTerm });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Search</h1>
          
          <form onSubmit={handleSearch} className="flex gap-4 max-w-md">
            <Input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon">
              <SearchIcon className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {searchTerm && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for "{searchTerm}"
            </p>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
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
              />
            ))}
          </div>
        ) : searchTerm ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No products found for "{searchTerm}"</p>
            <p className="text-sm text-muted-foreground mt-2">Try searching with different keywords</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Enter a search term to find products</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Search;