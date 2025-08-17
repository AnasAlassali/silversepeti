import { useState } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Collections", href: "/collections" },
    { name: "Silver", href: "/silver" },
    { name: "Gold", href: "/gold" },
    { name: "Custom", href: "/custom" },
    { name: "About", href: "/about" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-header-bg/95 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-serif font-bold text-header-foreground hover:text-gold transition-colors duration-300">
            SilverSepeti
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-header-foreground hover:text-gold transition-colors duration-300 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-header-foreground hover:text-gold transition-colors duration-300 p-2">
              <Search size={24} />
            </button>
            <button className="text-header-foreground hover:text-gold transition-colors duration-300 p-2 relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-gold text-primary text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </button>
            <Link 
              to="/account"
              className="text-header-foreground hover:text-gold transition-colors duration-300 p-2"
            >
              <User size={24} />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-header-foreground hover:text-gold transition-colors duration-300 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col space-y-3 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-header-foreground hover:text-gold transition-colors duration-300 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;