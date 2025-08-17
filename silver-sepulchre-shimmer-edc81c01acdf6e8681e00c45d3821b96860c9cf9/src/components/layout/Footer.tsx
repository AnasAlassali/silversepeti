import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const linkSections = [
    {
      title: "Shop",
      links: [
        { name: "All Collections", href: "/collections" },
        { name: "Silver Jewelry", href: "/silver" },
        { name: "Gold Jewelry", href: "/gold" },
        { name: "Custom Designs", href: "/custom" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Size Guide", href: "/size-guide" },
        { name: "Care Instructions", href: "/care" },
        { name: "Returns", href: "/returns" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Blog", href: "/blog" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
      ],
    },
  ];

  return (
    <footer className="bg-header-bg text-header-foreground">
      <div className="container mx-auto px-6 py-16">
        {/* Newsletter Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-serif font-bold mb-4">Stay Updated</h3>
          <p className="text-lg text-header-foreground/80 mb-8 max-w-2xl mx-auto">
            Be the first to know about our latest collections, exclusive offers, and jewelry care tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 input-luxury bg-white/10 border-white/20 text-header-foreground placeholder-header-foreground/60"
            />
            <button className="btn-luxury">Subscribe</button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link to="/" className="text-3xl font-serif font-bold text-header-foreground hover:text-gold transition-colors duration-300 block mb-4">
              SilverSepeti
            </Link>
            <p className="text-header-foreground/80 mb-6">
              Crafting exquisite silver and gold jewelry with passion and precision since 2020.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="text-header-foreground hover:text-gold transition-colors duration-300 p-2">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-header-foreground hover:text-gold transition-colors duration-300 p-2">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-header-foreground hover:text-gold transition-colors duration-300 p-2">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-header-foreground hover:text-gold transition-colors duration-300 p-2">
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Link Sections */}
          {linkSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-header-foreground/80 hover:text-gold transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-header-foreground/60 mb-4 md:mb-0">
            © 2024 SilverSepeti. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-header-foreground/60 hover:text-gold transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-header-foreground/60 hover:text-gold transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;