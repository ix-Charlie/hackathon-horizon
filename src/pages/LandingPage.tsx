import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Scale, 
  BrainCircuit, 
  FileSearch, 
  PenTool,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-24 pb-32 overflow-hidden">
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute top-[10%] left-[15%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border/50 text-[10px] font-bold uppercase tracking-wider mb-6">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            AI-Powered Legal Operating System
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl mx-auto">
            Horizon — Your <span className="text-muted-foreground italic">AI Legal</span> Associate
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Automate drafting, clause review, legal research, and matter intelligence. 
            Built for elite law firms who demand precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 rounded-full text-base font-semibold group" onClick={() => navigate('/app')}>
              Enter Workspace
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-base font-semibold border-muted-foreground/20 hover:bg-secondary">
              Request Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any, title: string, description: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
  >
    <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => (
  <section className="py-32 bg-secondary/20">
    <div className="container mx-auto px-6">
      <div className="mb-20 space-y-4">
        <h2 className="text-4xl font-bold tracking-tight">Legal Intelligence Reimagined</h2>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Horizon goes beyond chat. It deeply understands your matters, documents, and risk profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <FeatureCard 
          icon={PenTool} 
          title="Drafting Automation" 
          description="Generate complex legal notices and agreements with context-aware AI that matches your firm's voice."
          delay={0.1}
        />
        <FeatureCard 
          icon={FileSearch} 
          title="Clause Identification" 
          description="Automatically extract and categorize key clauses across thousands of documents in seconds."
          delay={0.2}
        />
        <FeatureCard 
          icon={BrainCircuit} 
          title="Argument Generation" 
          description="Simulate potential counter-arguments and generate strategic responses based on existing law."
          delay={0.3}
        />
        <FeatureCard 
          icon={ShieldCheck} 
          title="Risk Analysis" 
          description="Identify liabilities and missing protections in contracts before they become issues."
          delay={0.4}
        />
        <FeatureCard 
          icon={Scale} 
          title="Matter Briefing" 
          description="Unified intelligence summaries that distill entire cases into strategic recommendations."
          delay={0.5}
        />
        <FeatureCard 
          icon={Zap} 
          title="Instant Research" 
          description="Query your firm's entire vault using natural language to find precedents and memos."
          delay={0.6}
        />
      </div>
    </div>
  </section>
);

const WhyHorizon = () => (
  <section className="py-32 border-t border-border/50">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-bold tracking-tight mb-8">Why Elite Firms Choose Horizon</h2>
          <div className="space-y-6">
            {[
              { title: "Security First", desc: "Enterprise-grade encryption and isolated data spaces for every matter." },
              { title: "Precision Tuning", desc: "LLMs optimized for legal terminology and procedural logic." },
              { title: "Seamless Integration", desc: "Connects with your existing vault and matter management systems." },
              { title: "Time Arbitrage", desc: "Reclaim 15+ hours per week spent on document review and drafting." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-card border border-border rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            <div className="p-10 h-full flex flex-col justify-center">
              <div className="space-y-4">
                <div className="h-4 w-32 bg-secondary rounded animate-pulse" />
                <div className="h-4 w-48 bg-secondary rounded animate-pulse" />
                <div className="h-24 w-full bg-secondary rounded animate-pulse" />
                <div className="h-4 w-40 bg-secondary rounded animate-pulse" />
              </div>
              <div className="mt-12 flex gap-4">
                <div className="h-10 w-10 rounded-full bg-primary" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/4 bg-secondary rounded" />
                  <div className="h-3 w-1/2 bg-secondary rounded" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 p-6 bg-primary text-primary-foreground rounded-2xl shadow-xl">
            <p className="text-sm font-bold">98% Accuracy</p>
            <p className="text-xs opacity-80">in clause classification</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-border/50 bg-secondary/10">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold">H</span>
          </div>
          <span className="font-bold text-xl tracking-tight">Horizon</span>
        </div>
        <div className="flex gap-12">
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Product</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-foreground">Features</button></li>
              <li><button className="hover:text-foreground">Security</button></li>
              <li><button className="hover:text-foreground">Pricing</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Company</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-foreground">About</button></li>
              <li><button className="hover:text-foreground">Legal</button></li>
              <li><button className="hover:text-foreground">Contact</button></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-border/10 text-center text-xs text-muted-foreground">
        © 2024 Horizon Legal Technologies. All rights reserved. Built for professional use.
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">H</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Horizon</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-sm font-medium hover:text-primary transition-colors">Features</button>
            <button className="text-sm font-medium hover:text-primary transition-colors">Why Horizon</button>
            <Button variant="ghost" onClick={() => window.location.href='/login'}>Login</Button>
            <Button className="rounded-full px-6">Get Started</Button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Features />
        <WhyHorizon />
      </main>
      
      <Footer />
    </div>
  );
}
