import { useState } from "react";
import { Heart, ShoppingCart, Star, Shield, Truck, RotateCcw } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ringImage from "@/assets/product-ring.jpg";

const ProductDetail = () => {
  const [selectedSize, setSelectedSize] = useState("7");
  const [selectedMetal, setSelectedMetal] = useState("silver");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");

  const product = {
    name: "Diamond Elegance Ring",
    price: 899.99,
    originalPrice: 1099.99,
    rating: 5,
    reviews: 124,
    description: "Exquisite handcrafted ring featuring premium diamonds set in lustrous silver. Each piece is individually crafted by our master jewelers using traditional techniques passed down through generations.",
    images: [ringImage, ringImage, ringImage],
    features: [
      "Handcrafted by master jewelers",
      "Premium quality diamonds",
      "Lifetime warranty included",
      "Free resizing within 30 days"
    ]
  };

  const sizes = ["5", "6", "7", "8", "9", "10"];
  const metals = [
    { id: "silver", name: "Sterling Silver", price: 0 },
    { id: "gold", name: "18K Gold", price: 200 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden glass-card">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <div key={index} className="aspect-square rounded-xl overflow-hidden glass-card cursor-pointer hover:ring-2 hover:ring-gold transition-all duration-300">
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-serif font-bold text-primary mb-4">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < product.rating ? "text-gold fill-current" : "text-muted-foreground"}
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-bold text-primary">
                    ${product.price}
                  </span>
                  <span className="text-2xl text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Metal Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Metal Type</h3>
                <div className="grid grid-cols-2 gap-3">
                  {metals.map((metal) => (
                    <button
                      key={metal.id}
                      onClick={() => setSelectedMetal(metal.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedMetal === metal.id
                          ? 'border-gold bg-gold/10'
                          : 'border-border hover:border-gold/50'
                      }`}
                    >
                      <div className="font-medium">{metal.name}</div>
                      {metal.price > 0 && (
                        <div className="text-sm text-muted-foreground">+${metal.price}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Ring Size</h3>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-xl border-2 transition-all duration-300 ${
                        selectedSize === size
                          ? 'border-gold bg-gold/10 text-gold'
                          : 'border-border hover:border-gold/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl border border-border hover:border-gold/50 transition-colors duration-300"
                  >
                    -
                  </button>
                  <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-xl border border-border hover:border-gold/50 transition-colors duration-300"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button className="w-full btn-hero">
                  <ShoppingCart size={20} className="mr-2" />
                  Add to Cart
                </button>
                
                <div className="grid grid-cols-2 gap-4">
                  <button className="btn-secondary">
                    <Heart size={20} className="mr-2" />
                    Wishlist
                  </button>
                  <button className="btn-luxury">
                    Buy Now
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center">
                  <Shield size={24} className="mx-auto mb-2 text-gold" />
                  <div className="text-sm font-medium">Warranty</div>
                </div>
                <div className="text-center">
                  <Truck size={24} className="mx-auto mb-2 text-gold" />
                  <div className="text-sm font-medium">Free Shipping</div>
                </div>
                <div className="text-center">
                  <RotateCcw size={24} className="mx-auto mb-2 text-gold" />
                  <div className="text-sm font-medium">30-Day Returns</div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex gap-8 mb-8 border-b border-border">
              {["details", "care", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 capitalize font-medium transition-colors duration-300 ${
                    activeTab === tab
                      ? 'text-primary border-b-2 border-gold'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="prose max-w-none">
              {activeTab === "details" && (
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-4">Product Details</h3>
                  <p className="text-lg text-muted-foreground mb-6">{product.description}</p>
                  <ul className="space-y-2">
                    <li><strong>Material:</strong> Sterling Silver 925</li>
                    <li><strong>Stone:</strong> Premium Grade Diamonds</li>
                    <li><strong>Weight:</strong> 3.2 grams</li>
                    <li><strong>Origin:</strong> Handcrafted in our studio</li>
                  </ul>
                </div>
              )}
              
              {activeTab === "care" && (
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-4">Care Instructions</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>Keep your jewelry looking beautiful with these simple care tips:</p>
                    <ul className="space-y-2">
                      <li>• Store in a dry place away from direct sunlight</li>
                      <li>• Clean with a soft cloth after each wear</li>
                      <li>• Avoid contact with perfumes and chemicals</li>
                      <li>• Professional cleaning recommended every 6 months</li>
                    </ul>
                  </div>
                </div>
              )}
              
              {activeTab === "reviews" && (
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-4">Customer Reviews</h3>
                  <p className="text-muted-foreground">Reviews coming soon...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;