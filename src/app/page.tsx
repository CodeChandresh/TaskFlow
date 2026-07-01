import Link from "next/link";
import { ArrowRight, CheckCircle, Users, Zap, Shield, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">TaskFlow</Link>
          <nav className="hidden md:flex gap-6">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          </nav>
          <div className="flex gap-4">
            <Link href="/api/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/api/auth/signin">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Manage Tasks with Your Team in Real-Time
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            TaskFlow is a collaborative task management platform that helps teams 
            organize, track, and complete projects together with powerful real-time features.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/api/auth/signin">
              <Button size="lg" className="gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="w-8 h-8 text-primary" />}
              title="Real-Time Collaboration"
              description="See updates instantly as your team works together on tasks."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-primary" />}
              title="Role-Based Access"
              description="Admin, Manager, and Member roles with granular permissions."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-primary" />}
              title="Kanban Boards"
              description="Drag-and-drop task management with intuitive visual boards."
            />
            <FeatureCard
              icon={<CreditCard className="w-8 h-8 text-primary" />}
              title="Stripe Billing"
              description="Seamless subscription management with secure payments."
            />
            <FeatureCard
              icon={<CheckCircle className="w-8 h-8 text-primary" />}
              title="Task Tracking"
              description="Track progress, set priorities, and manage due dates easily."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-primary" />}
              title="Team Workspaces"
              description="Organize projects into workspaces for better collaboration."
            />
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="pricing" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              title="Free"
              price="$0"
              period="/month"
              description="Perfect for individuals"
              features={["Up to 3 projects", "Basic task management", "1 workspace"]}
            />
            <PricingCard
              title="Pro"
              price="$9"
              period="/month"
              description="For growing teams"
              features={["Unlimited projects", "Real-time collaboration", "Unlimited workspaces", "Priority support", "Advanced analytics"]}
              popular
            />
            <PricingCard
              title="Enterprise"
              price="$29"
              period="/month"
              description="For large organizations"
              features={["Everything in Pro", "Custom integrations", "Dedicated support", "SLA guarantee", "Advanced security"]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of teams already using TaskFlow to manage their projects.
          </p>
          <Link href="/api/auth/signin">
            <Button size="lg" className="gap-2">
              Start Your Free Trial <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 TaskFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function PricingCard({ title, price, period, description, features, popular }: { 
  title: string; 
  price: string; 
  period: string; 
  description: string; 
  features: string[];
  popular?: boolean;
}) {
  return (
    <div className={`p-8 rounded-lg border bg-card ${popular ? 'border-primary shadow-lg relative' : ''}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <div className="mb-4">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-muted-foreground">{period}</span>
      </div>
      <p className="text-muted-foreground mb-6">{description}</p>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/api/auth/signin">
        <Button className="w-full" variant={popular ? "default" : "outline"}>
          Get Started
        </Button>
      </Link>
    </div>
  );
}
