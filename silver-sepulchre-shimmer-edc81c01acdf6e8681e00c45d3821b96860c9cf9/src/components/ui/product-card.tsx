import { useState } from "react";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
  isSale?: boolean;
  rating?: number;
  category: string;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  originalPrice, 
  image, 
  isNew, 
  isSale, 
  rating, 
  category 
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="product-card group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {isNew && (
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
            New
          </span>
        )}
        {isSale && (
          <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-medium">
            Sale
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => setIsWishlisted(!isWishlisted)}
        className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
          isWishlisted 
            ? 'bg-destructive text-destructive-foreground' 
            : 'bg-white/20 text-foreground hover:bg-white/30'
        }`}
      >
        <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
      </button>

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-t-2xl aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Hover Overlay */}
        <div 
          className={`absolute inset-0 bg-primary/20 backdrop-blur-sm transition-opacity duration-300 flex items-center justify-center gap-4 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Link
            to={`/product/${id}`}
            className="p-3 bg-white/90 text-primary rounded-full hover:bg-white transition-colors duration-300"
          >
            <Eye size={20} />
          </Link>
          <button className="p-3 bg-white/90 text-primary rounded-full hover:bg-white transition-colors duration-300">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wide">
          {category}
        </div>
        
        <Link to={`/product/${id}`}>
          <h3 className="font-serif text-lg font-semibold mb-2 hover:text-primary transition-colors duration-300">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        {rating && (
          <div className="flex items-center mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i} 
                  className={`text-sm ${i < rating ? 'text-gold' : 'text-muted-foreground'}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-2">({rating}.0)</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-primary">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;