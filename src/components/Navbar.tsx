import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/offers", label: "Offers" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const location = useLocation();
  const { count, bump } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (bump === 0) return;
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 500);
    return () => clearTimeout(t);
  }, [bump]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-smooth",
        scrolled
          ? "bg-background/80 backdrop-blur-xl shadow-soft border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="NovaTech logo" className="h-9 w-9 transition-smooth group-hover:scale-110" width={36} height={36} />
          <span className="font-display font-bold text-xl text-primary">
            Nova<span className="gradient-text">Tech</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-smooth relative",
                  isActive
                    ? "text-secondary"
                    : "text-foreground/80 hover:text-secondary"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" aria-label={`Cart with ${count} items`} className="relative">
            <Link to="/cart">
              <ShoppingCart className={cn("h-5 w-5 transition-smooth", pulse && "scale-125")} />
              {count > 0 && (
                <span
                  className={cn(
                    "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full gradient-accent text-[11px] font-bold text-primary grid place-items-center shadow-glow",
                    pulse && "animate-scale-in"
                  )}
                >
                  {count}
                </span>
              )}
            </Link>
          </Button>
          <Button asChild variant="hero" size="sm" className="hidden md:inline-flex">
            <Link to="/login">Sign In</Link>
          </Button>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-3 rounded-md text-sm font-medium",
                    isActive ? "bg-muted text-secondary" : "text-foreground/80"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button asChild variant="hero" className="mt-2">
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
