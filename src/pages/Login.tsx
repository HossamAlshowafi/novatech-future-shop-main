import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { Lock, Mail, User } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const loginSchema = z.object({
  email: z.string().trim().email({ message: "Enter a valid email" }).max(255),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(100),
});

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100),
});

type Errors = Partial<Record<"name" | "email" | "password", string>>;

const Login = () => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [errors, setErrors] = useState<Errors>({});
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: (fd.get("name") as string) ?? "",
      email: (fd.get("email") as string) ?? "",
      password: (fd.get("password") as string) ?? "",
    };

    const schema = mode === "login" ? loginSchema : registerSchema;
    const result = schema.safeParse(data);

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof Errors;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      toast.error("Please fix the errors below");
      return;
    }

    setErrors({});
    toast.success(mode === "login" ? "Login successful" : "Account created successfully", {
      description: "Redirecting to home...",
    });
    setTimeout(() => navigate("/"), 900);
  };

  return (
    <Layout>
      <section className="container py-16 min-h-[80vh] grid place-items-center">
        <div className="w-full max-w-md bg-card rounded-3xl shadow-card border border-border p-8 md:p-10 animate-scale-in">
          <div className="text-center mb-8">
            <img src={logo} alt="NovaTech" className="h-12 w-12 mx-auto mb-4" width={48} height={48} />
            <h1 className="font-display font-bold text-3xl text-primary mb-1">
              {mode === "login" ? "Welcome back" : "Create account"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {mode === "login" ? "Sign in to continue shopping" : "Join NovaTech in seconds"}
            </p>
          </div>

          <div className="flex gap-2 p-1 bg-muted rounded-xl mb-6">
            {(["login", "register"] as const).map(m => (
              <button
                key={m}
                type="button"
                onClick={() => { setMode(m); setErrors({}); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-smooth ${
                  mode === m ? "bg-card text-primary shadow-soft" : "text-muted-foreground"
                }`}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            {mode === "register" && (
              <InputField icon={User} name="name" type="text" placeholder="Full name" error={errors.name} />
            )}
            <InputField icon={Mail} name="email" type="email" placeholder="Email address" error={errors.email} />
            <InputField icon={Lock} name="password" type="password" placeholder="Password" error={errors.password} />

            {mode === "login" && (
              <div className="text-right">
                <a href="#" className="text-sm text-secondary hover:text-accent transition-smooth">Forgot password?</a>
              </div>
            )}

            <Button type="submit" variant="hero" size="lg" className="w-full">
              {mode === "login" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === "login" ? "New to NovaTech?" : "Already have an account?"}{" "}
            <button
              onClick={() => { setMode(mode === "login" ? "register" : "login"); setErrors({}); }}
              className="text-secondary font-semibold hover:text-accent transition-smooth"
            >
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>

          <p className="text-center text-xs text-muted-foreground mt-8">
            <Link to="/" className="hover:text-secondary">← Back to home</Link>
          </p>
        </div>
      </section>
    </Layout>
  );
};

const InputField = ({
  icon: Icon,
  error,
  ...props
}: { icon: React.ElementType; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div>
    <div className="relative">
      <Icon className={cn(
        "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 transition-smooth",
        error ? "text-destructive" : "text-muted-foreground"
      )} />
      <input
        {...props}
        className={cn(
          "w-full h-12 pl-11 pr-4 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 transition-smooth",
          error
            ? "border-destructive ring-destructive/20 focus:border-destructive focus:ring-destructive/20"
            : "border-input focus:border-accent focus:ring-accent/20"
        )}
      />
    </div>
    {error && <p className="text-xs text-destructive mt-1.5 ml-1 animate-fade-in">{error}</p>}
  </div>
);

export default Login;
