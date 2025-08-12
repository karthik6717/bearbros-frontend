import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Sale = () => {
  const saleProducts = products.filter(p => p.originalPrice);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-premium py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Sale</h1>
          <p className="text-muted-foreground text-lg">
            Limited time offers on premium t-shirts
          </p>
          {saleProducts.length === 0 && (
            <div className="mt-8 text-center">
              <p className="text-lg text-muted-foreground">No sale items available at the moment.</p>
              <p className="text-sm text-muted-foreground mt-2">Check back soon for amazing deals!</p>
            </div>
          )}
        </div>

        {saleProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {saleProducts.map((product) => (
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
                isSale={true}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Sale;