import ProductCard from "@/components/ui/product-card";
import ringImage from "@/assets/product-ring.jpg";
import necklaceImage from "@/assets/product-necklace.jpg";
import earringsImage from "@/assets/product-earrings.jpg";

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: "1",
      name: "Diamond Elegance Ring",
      price: 899.99,
      originalPrice: 1099.99,
      image: ringImage,
      isNew: true,
      isSale: true,
      rating: 5,
      category: "Rings"
    },
    {
      id: "2",
      name: "Silver Chain Necklace",
      price: 299.99,
      image: necklaceImage,
      isNew: true,
      rating: 5,
      category: "Necklaces"
    },
    {
      id: "3",
      name: "Gold Drop Earrings",
      price: 449.99,
      image: earringsImage,
      rating: 4,
      category: "Earrings"
    },
    {
      id: "4",
      name: "Classic Silver Band",
      price: 199.99,
      originalPrice: 249.99,
      image: ringImage,
      isSale: true,
      rating: 5,
      category: "Rings"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-accent/50 rounded-full px-6 py-2 mb-6">
            <span className="text-gold mr-2">✨</span>
            <span className="text-sm font-medium text-accent-foreground">Bestsellers</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            Featured Collection
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most beloved pieces, crafted with precision and designed to make every moment special.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="fade-in"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="btn-luxury group">
            View All Products
            <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;