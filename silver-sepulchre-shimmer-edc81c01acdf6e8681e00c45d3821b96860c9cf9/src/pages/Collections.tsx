import { useState } from "react";
import { Filter, Grid, List, SortAsc } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/product-card";
import ringImage from "@/assets/product-ring.jpg";
import necklaceImage from "@/assets/product-necklace.jpg";
import earringsImage from "@/assets/product-earrings.jpg";

const Collections = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    metal: [],
    priceRange: [0, 2000]
  });

  const products = [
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
    },
    {
      id: "5",
      name: "Pearl Pendant Necklace",
      price: 599.99,
      image: necklaceImage,
      rating: 5,
      category: "Necklaces"
    },
    {
      id: "6",
      name: "Vintage Hoop Earrings",
      price: 329.99,
      image: earringsImage,
      rating: 4,
      category: "Earrings"
    }
  ];

  const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];
  const metals = ["Silver", "Gold", "Platinum"];
  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "newest", label: "Newest First" },
    { value: "rating", label: "Highest Rated" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24">
        {/* Page Header */}
        <section className="py-16 bg-gradient-to-r from-accent/20 to-gold/20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-serif font-bold text-primary mb-6">
              Our Collections
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our complete range of handcrafted jewelry, from elegant rings to statement necklaces.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="lg:w-1/4">
              <div className="glass-card p-6 rounded-2xl sticky top-28">
                <div className="flex items-center gap-2 mb-6">
                  <Filter size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold">Filters</h3>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Category</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          className="text-gold focus:ring-gold"
                        />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Metal Type */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Metal Type</h4>
                  <div className="space-y-2">
                    {metals.map((metal) => (
                      <label key={metal} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="text-gold focus:ring-gold rounded"
                        />
                        <span className="text-sm">{metal}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      className="w-full accent-gold"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>$0</span>
                      <span>$2000+</span>
                    </div>
                  </div>
                </div>

                <button className="w-full btn-secondary">
                  Apply Filters
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div className="text-muted-foreground">
                  Showing {products.length} products
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort Dropdown */}
                  <div className="flex items-center gap-2">
                    <SortAsc size={20} className="text-muted-foreground" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="input-luxury min-w-0 w-auto"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* View Mode Toggle */}
                  <div className="flex border border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 transition-colors duration-300 ${
                        viewMode === "grid" ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                      }`}
                    >
                      <Grid size={20} />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 transition-colors duration-300 ${
                        viewMode === "list" ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                      }`}
                    >
                      <List size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products Grid/List */}
              <div className={`grid gap-8 ${
                viewMode === "grid" 
                  ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" 
                  : "grid-cols-1"
              }`}>
                {products.map((product, index) => (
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

              {/* Load More */}
              <div className="text-center mt-12">
                <button className="btn-secondary">
                  Load More Products
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Collections;