import { Mail, MapPin, Phone, Send } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Phone, label: "Call us", value: "+1 (555) 010-2024" },
  { icon: Mail, label: "Email", value: "support@novatech.com" },
  { icon: MapPin, label: "Visit", value: "100 Innovation Way, San Francisco" },
];

const Contact = () => {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    (e.target as HTMLFormElement).reset();
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
  };

  return (
    <Layout>
      <section className="bg-muted/40 border-b border-border">
        <div className="container py-16 text-center">
          <h1 className="font-display font-bold text-5xl md:text-6xl text-primary mb-3">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Questions, feedback, or partnership? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="container py-16 grid lg:grid-cols-[1fr_1.4fr] gap-10">
        <div className="space-y-4">
          {contactInfo.map((info) => (
            <div key={info.label} className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:border-accent/40 transition-smooth flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl gradient-accent grid place-items-center shrink-0">
                <info.icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{info.label}</p>
                <p className="font-display font-semibold text-primary">{info.value}</p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl gradient-primary p-6 text-primary-foreground">
            <p className="text-xs uppercase tracking-widest text-accent font-bold mb-2">Support hours</p>
            <p className="font-display text-lg">Mon–Fri · 9:00–18:00 PST</p>
            <p className="text-sm text-primary-foreground/70 mt-1">Sat–Sun · 10:00–16:00</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-card space-y-5">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
            <input required type="text" placeholder="Your full name"
              className="w-full h-12 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-smooth" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
            <input required type="email" placeholder="you@example.com"
              className="w-full h-12 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-smooth" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
            <input required type="text" placeholder="Subject"
              className="w-full h-12 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-smooth" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
            <textarea required rows={5} placeholder="Tell us how we can help..."
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-smooth resize-none" />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full">
            Send Message <Send className="h-4 w-4" />
          </Button>
        </form>
      </section>
    </Layout>
  );
};

export default Contact;
