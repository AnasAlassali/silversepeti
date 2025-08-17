import { Link } from "react-router-dom";

const CategoriesSection = () => {
  const categories = [
    {
      id: "rings",
      name: "Rings",
      href: "/collections?category=rings",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
      description: "Elegant engagement and wedding rings"
    },
    {
      id: "necklaces", 
      name: "Necklaces",
      href: "/collections?category=necklaces",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&crop=center",
      description: "Beautiful chains and pendants"
    },
    {
      id: "bracelets",
      name: "Bracelets", 
      href: "/collections?category=bracelets",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop&crop=center",
      description: "Stunning wrist accessories"
    },
    {
      id: "earrings",
      name: "Earrings",
      href: "/collections?category=earrings", 
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&crop=center",
      description: "Delicate drops and statement pieces"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-serif font-bold text-primary mb-8">
            Categories
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={category.href}
              className="group"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="relative overflow-hidden rounded-3xl bg-card border border-border hover:border-gold/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                {/* Background with overlay */}
                <div className="aspect-[4/3] relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Dark overlay with golden glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent"></div>
                  
                  {/* Golden glow effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-radial from-gold/20 via-transparent to-transparent"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-4xl font-serif font-bold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-lg">
                    {category.description}
                  </p>
                </div>

                {/* Hover indicator */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full border-2 border-gold/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                  <span className="text-gold text-xl">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;