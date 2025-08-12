import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getNewProducts } from "@/data/products";

const NewFeatured = () => {
  const newProducts = getNewProducts();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">New & Featured</h1>
          <p className="text-muted-foreground text-lg">
            Discover our latest arrivals and featured collections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newProducts.map((product) => (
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
      </main>
      <Footer />
    </div>
  );
};

export default NewFeatured;