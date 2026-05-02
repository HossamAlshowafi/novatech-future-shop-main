import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Cart = () => {
  const { items, total, removeItem, updateQty, clear } = useCart();

  const handleRemove = (id: string, name: string) => {
    removeItem(id);
    toast.success(`${name} removed from cart`);
  };

  const handleCheckout = () => {
    toast.success("Order placed!", { description: "This is a demo checkout." });
    clear();
  };

  return (
    <Layout>
      <section className="bg-muted/40 border-b border-border">
        <div className="container py-12">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary mb-2">
            Your <span className="gradient-text">Cart</span>
          </h1>
          <p className="text-muted-foreground">
            {items.length === 0 ? "No items yet" : `${items.length} item${items.length > 1 ? "s" : ""} ready to ship`}
          </p>
        </div>
      </section>

      <section className="container py-12">
        {items.length === 0 ? (
          <div className="bg-card rounded-3xl border border-border p-16 text-center max-w-xl mx-auto animate-fade-in">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl gradient-accent mb-6">
              <ShoppingBag className="h-10 w-10 text-primary" />
            </div>
            <h2 className="font-display font-bold text-2xl text-primary mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
            <Button asChild variant="hero" size="lg">
              <Link to="/products">Browse Products <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="bg-card rounded-2xl border border-border shadow-soft p-4 flex gap-4 items-center animate-fade-in hover:border-accent/40 transition-smooth"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width={96}
                    height={96}
                    className="h-24 w-24 rounded-xl object-cover bg-muted shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{item.category}</p>
                    <h3 className="font-display font-semibold text-primary truncate">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                  </div>

                  <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                    <button
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      className="h-8 w-8 grid place-items-center rounded-lg bg-card hover:text-secondary transition-smooth"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      className="h-8 w-8 grid place-items-center rounded-lg bg-card hover:text-secondary transition-smooth"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right w-24 shrink-0">
                    <p className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id, item.name)}
                    className="h-9 w-9 grid place-items-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>

            <aside className="bg-card rounded-2xl border border-border shadow-card p-6 h-fit lg:sticky lg:top-24">
              <h3 className="font-display font-bold text-xl text-primary mb-5">Order Summary</h3>
              <div className="space-y-3 text-sm border-b border-border pb-4 mb-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-secondary font-semibold">FREE</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline mb-6">
                <span className="font-display font-semibold text-primary">Total</span>
                <span className="font-display font-bold text-2xl text-primary">${total.toFixed(2)}</span>
              </div>
              <Button onClick={handleCheckout} variant="hero" size="lg" className="w-full">
                Checkout <ArrowRight className="h-4 w-4" />
              </Button>
              <Button asChild variant="ghost" className="w-full mt-2">
                <Link to="/products">Continue shopping</Link>
              </Button>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Cart;
