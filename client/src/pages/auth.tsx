import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leaf, ArrowLeft, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem("nourish_users") || "[]");
    const user = users.find((u: any) => u.email === loginEmail);

    setTimeout(() => {
      if (!user) {
        setError("This email is not registered. Please sign up first.");
        setActiveTab("signup");
        setIsLoading(false);
      } else if (user.password !== loginPassword) {
        setError("Invalid password. Please try again.");
        setIsLoading(false);
      } else {
        // Mock successful login
        localStorage.setItem("nourish_user_session", JSON.stringify(user));
        setIsLoading(false);
        setLocation("/plan");
      }
    }, 1000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const users = JSON.parse(localStorage.getItem("nourish_users") || "[]");
    
    if (users.find((u: any) => u.email === signupEmail)) {
      setError("This email is already registered. Please login.");
      setActiveTab("login");
      setIsLoading(false);
      return;
    }

    const newUser = { name: signupName, email: signupEmail, password: signupPassword };
    users.push(newUser);
    localStorage.setItem("nourish_users", JSON.stringify(users));
    localStorage.setItem("nourish_user_session", JSON.stringify(newUser));

    setTimeout(() => {
      setIsLoading(false);
      setLocation("/plan");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <div className="bg-primary/10 p-3 rounded-full mb-2">
            <Leaf className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">Welcome to Nourish</h1>
          <p className="text-muted-foreground italic text-sm">Your journey to healing starts here.</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive rounded-2xl">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Notice</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4 bg-secondary/50 rounded-full p-1 h-12">
            <TabsTrigger value="login" className="rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm">Login</TabsTrigger>
            <TabsTrigger value="signup" className="rounded-full data-[state=active]:bg-white data-[state=active]:shadow-sm">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="border-border/50 shadow-xl shadow-primary/5 rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="font-serif">Login</CardTitle>
                <CardDescription>Enter your email to access your journey.</CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      required 
                      className="rounded-xl border-border/50 focus-visible:ring-primary/20"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      required 
                      className="rounded-xl border-border/50 focus-visible:ring-primary/20"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90 rounded-full h-11" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            <Card className="border-border/50 shadow-xl shadow-primary/5 rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="font-serif">Create an Account</CardTitle>
                <CardDescription>Start your recovery journey today.</CardDescription>
              </CardHeader>
              <form onSubmit={handleSignup}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Name</Label>
                    <Input 
                      id="signup-name" 
                      placeholder="How should we call you?" 
                      required 
                      className="rounded-xl border-border/50 focus-visible:ring-primary/20"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input 
                      id="signup-email" 
                      type="email" 
                      placeholder="name@example.com" 
                      required 
                      className="rounded-xl border-border/50 focus-visible:ring-primary/20"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input 
                      id="signup-password" 
                      type="password" 
                      required 
                      className="rounded-xl border-border/50 focus-visible:ring-primary/20"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90 rounded-full h-11" disabled={isLoading}>
                    {isLoading ? "Creating account..." : "Sign Up"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>

        <p className="mt-8 text-center text-xs text-muted-foreground px-8 leading-relaxed italic">
          "The greatest step towards a life of happiness is to learn to love yourself."
        </p>
      </motion.div>
    </div>
  );
}
