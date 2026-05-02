import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Zap } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="NovaTech" className="h-9 w-9" width={36} height={36} loading="lazy" />
            <span className="font-display font-bold text-xl">
              Nova<span className="gradient-text">Tech</span>
            </span>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Smart Tech. Better Life. Premium devices delivered to your door.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-accent">Shop</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/products" className="hover:text-accent transition-smooth">Smartphones</Link></li>
            <li><Link to="/products" className="hover:text-accent transition-smooth">Laptops</Link></li>
            <li><Link to="/products" className="hover:text-accent transition-smooth">Accessories</Link></li>
            <li><Link to="/products" className="hover:text-accent transition-smooth">Appliances</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-accent">Company</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/offers" className="hover:text-accent transition-smooth">Offers</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-smooth">Contact</Link></li>
            <li><a href="#" className="hover:text-accent transition-smooth">About</a></li>
            <li><a href="#" className="hover:text-accent transition-smooth">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-accent">Connect</h4>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-smooth"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-primary-foreground/70 flex items-center gap-2">
            <Zap className="h-4 w-4 text-accent" /> Free shipping on orders $99+
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 text-sm text-primary-foreground/60 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} NovaTech. All rights reserved.</p>
          <p>Crafted for the future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
