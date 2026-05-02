import { Link } from "react-router-dom";
import { ArrowRight, Headphones, Laptop, ShieldCheck, Smartphone, Sparkles, Truck, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import heroImg from "@/assets/hero.jpg";

const categoryIcons = {
  Smartphones: Smartphone,
  Laptops: Laptop,
  Accessories: Headphones,
  Appliances: Zap,
};

const categories = [
  { name: "Smartphones" as const, desc: "Latest 5G flagships" },
  { name: "Laptops" as const, desc: "Ultra-thin power" },
  { name: "Accessories" as const, desc: "Audio & wearables" },
  { name: "Appliances" as const, desc: "Smart home tech" },
];

const Index = () => {
  const featured = products.slice(0, 4);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero text-primary-foreground">
        <div className="absolute inset-0 opacity-60" style={{ background: "var(--gradient-glow)" }} />
        <div className="container relative grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-28">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/30 text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5" /> New Season Drop
            </span>
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6">
              Smart Tech.<br />
              <span className="gradient-text">Better Life.</span>
            </h1>
            <p className="text-lg text-primary-foreground/75 mb-8 max-w-lg leading-relaxed">
              Discover the latest smartphones, laptops, and smart devices —
              engineered for tomorrow, available today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/products">Shop Now <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="glow" size="xl">
                <Link to="/offers">View Offers</Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 mt-12 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-accent" /> Free Shipping</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> 2-Year Warranty</div>
              <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-accent" /> 24h Delivery</div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full" />
            <img
              src={heroImg}
              alt="Premium tech devices"
              width={1536}
              height={1024}
              className="relative rounded-2xl shadow-glow animate-float"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-20">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-3">
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-muted-foreground">Find exactly what you need</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const Icon = categoryIcons[cat.name];
            return (
              <Link
                key={cat.name}
                to="/products"
                className="group bg-card rounded-2xl p-8 shadow-soft border border-border/60 hover:border-accent/50 glow-on-hover text-center"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl gradient-accent mb-4 transition-smooth group-hover:scale-110">
                  <Icon className="h-8 w-8 text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-semibold text-lg text-primary mb-1">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-3">Featured Products</h2>
            <p className="text-muted-foreground">Handpicked for you</p>
          </div>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link to="/products">View All <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-10 md:p-16 text-primary-foreground">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Upgrade your tech today
            </h2>
            <p className="text-primary-foreground/75 mb-8">
              Get exclusive deals on premium devices. Free shipping on orders over $99.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/offers">Explore Deals <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
