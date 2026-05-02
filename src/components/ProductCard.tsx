import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const badgeStyles = {
  SALE: "bg-destructive text-destructive-foreground",
  NEW: "bg-accent text-accent-foreground",
  HOT: "bg-secondary text-secondary-foreground",
};

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [bouncing, setBouncing] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setBouncing(true);
    setAdded(true);
    toast.success("Product added to cart", { description: product.name });
    setTimeout(() => setBouncing(false), 400);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article
      className={cn(
        "group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-smooth border border-border/60 hover:border-accent/40",
        bouncing && "animate-scale-in"
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={400}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
        />
        {product.badge && (
          <span className={cn(
            "absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide",
            badgeStyles[product.badge]
          )}>
            {product.badge}
            {product.discount && product.badge === "SALE" ? ` -${product.discount}%` : ""}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{product.category}</p>
        <h3 className="font-display font-semibold text-lg text-foreground mb-3 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-primary">${product.price}</span>
              {product.oldPrice && (
                <span className="text-sm text-muted-foreground line-through">${product.oldPrice}</span>
              )}
            </div>
          </div>
          <Button
            size="icon"
            variant="hero"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className={cn("active:scale-90 transition-transform", added && "gradient-primary")}
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
