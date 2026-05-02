import { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { products, type Category } from "@/data/products";
import { cn } from "@/lib/utils";

const cats: ("All" | Category)[] = ["All", "Smartphones", "Laptops", "Accessories", "Appliances"];

const Products = () => {
  const [active, setActive] = useState<"All" | Category>("All");
  const [maxPrice, setMaxPrice] = useState(2500);

  const filtered = useMemo(
    () => products.filter(p => (active === "All" || p.category === active) && p.price <= maxPrice),
    [active, maxPrice]
  );

  return (
    <Layout>
      <section className="bg-muted/40 border-b border-border">
        <div className="container py-12">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary mb-2">All Products</h1>
          <p className="text-muted-foreground">Browse our full catalog of premium tech</p>
        </div>
      </section>

      <section className="container py-10 grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="space-y-8 lg:sticky lg:top-24 self-start">
          <div>
            <h3 className="font-display font-semibold text-primary mb-3">Category</h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {cats.map(c => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={cn(
                    "text-left px-4 py-2 rounded-lg text-sm font-medium transition-smooth border",
                    active === c
                      ? "bg-primary text-primary-foreground border-primary shadow-soft"
                      : "bg-card text-foreground/80 border-border hover:border-accent/50 hover:text-secondary"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display font-semibold text-primary mb-3">Max Price</h3>
            <Slider
              value={[maxPrice]}
              onValueChange={(v) => setMaxPrice(v[0])}
              min={100}
              max={2500}
              step={50}
            />
            <p className="text-sm text-muted-foreground mt-3">Up to <span className="text-primary font-semibold">${maxPrice}</span></p>
          </div>
        </aside>

        <div>
          <p className="text-sm text-muted-foreground mb-6">{filtered.length} products</p>
          {filtered.length === 0 ? (
            <div className="bg-card rounded-2xl p-12 text-center border border-border">
              <p className="text-muted-foreground mb-4">No products match your filters.</p>
              <Button variant="hero" onClick={() => { setActive("All"); setMaxPrice(2500); }}>Reset</Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
