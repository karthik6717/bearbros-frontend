import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Collections = () => {
  const graphicTees = products.filter(p => p.category === "Graphic Tees");
  const essentials = products.filter(p => p.category === "Essentials");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Collections</h1>
          <p className="text-muted-foreground text-lg">
            Curated collections for every style
          </p>
        </div>

        {/* Graphic Tees Collection */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Graphic Tees</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {graphicTees.map((product) => (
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
        </section>

        {/* Essentials Collection */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-6">Essentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {essentials.map((product) => (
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
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Collections;