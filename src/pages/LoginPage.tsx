import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, Mail, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder login logic
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <Button 
        variant="ghost" 
        className="absolute top-8 left-8 gap-2 text-muted-foreground hover:text-foreground"
        onClick={() => navigate('/')}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
            <span className="text-primary-foreground font-bold text-2xl">H</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Horizon Workspace</h1>
          <p className="text-muted-foreground mt-2">Elite AI Legal Associate Platform</p>
        </div>

        <Card className="border-border/50 bg-card/80 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
          <CardHeader className="space-y-1 pb-8">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access your firm's secure vault.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    type="email" 
                    placeholder="name@firm.legal" 
                    className="pl-10 h-12 bg-secondary/50 border-border/50 focus-visible:ring-1 focus-visible:ring-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 h-12 bg-secondary/50 border-border/50 focus-visible:ring-1 focus-visible:ring-primary"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center justify-between mt-2 px-1">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="remember" className="rounded border-border bg-secondary text-primary focus:ring-primary" />
                    <label htmlFor="remember" className="text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors">Remember me</label>
                  </div>
                  <button type="button" className="text-xs font-medium text-primary hover:underline transition-all">Forgot password?</button>
                </div>
              </div>
              <Button type="submit" className="w-full h-12 text-base font-semibold group mt-4">
                Sign In
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pb-8">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Authorized Access Only</span>
              </div>
            </div>
            <p className="text-center text-xs text-muted-foreground leading-relaxed">
              By signing in, you agree to Horizon's <button className="text-primary hover:underline">Terms of Service</button> and <button className="text-primary hover:underline">Professional Secrecy Guidelines</button>.
            </p>
          </CardFooter>
        </Card>

        <div className="mt-8 text-center bg-secondary/20 rounded-2xl p-4 border border-border/30">
          <p className="text-sm text-muted-foreground">
            Firm looking for Horizon? <button className="text-primary font-bold hover:underline">Contact Sales</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
