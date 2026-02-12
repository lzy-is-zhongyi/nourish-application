import { Link, useLocation } from "wouter";
import { Leaf, Menu, X, BookOpen, Instagram, LogOut, User, PlusCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const session = localStorage.getItem("nourish_user_session");
    if (session) {
      setUser(JSON.parse(session));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("nourish_user_session");
    setUser(null);
    setLocation("/");
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    if (!user && (href === "/plan" || href === "/past-meals" || href === "/journal")) {
      setLocation("/auth");
    } else {
      setLocation(href);
    }
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/plan", label: "Start a Meal", icon: PlusCircle, protected: true },
    { href: "/past-meals", label: "Past Meals", protected: true },
    { href: "/journal", label: "Journal", protected: true },
    { href: "/articles", label: "Articles", protected: false },
    { href: "https://www.instagram.com/nourish.heals", label: "Connect", icon: Instagram, protected: false },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
            <Leaf className="h-5 w-5 text-primary" />
          </div>
          <span className="font-serif text-2xl font-semibold text-foreground tracking-tight">
            nourish
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button 
              key={link.href} 
              onClick={() => handleLinkClick(link.href)}
              className={`text-sm font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                link.label === "Start a Meal" ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.icon && <link.icon className="h-4 w-4" />}
              {link.label}
            </button>
          ))}
          
          {user ? (
            <div className="flex items-center gap-4 border-l pl-8 border-border/50">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <User className="h-4 w-4" />
                <span>{user.name}</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="text-muted-foreground hover:text-destructive flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4 border-l pl-8 border-border/50">
              <Link href="/auth">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  Log In
                </Button>
              </Link>
              <Link href="/auth">
                <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                  Get Support
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {user && (
                  <div className="pb-4 border-b border-border/50 mb-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Signed in as</p>
                    <p className="font-serif text-lg font-bold">{user.name}</p>
                  </div>
                )}
                {links.map((link) => (
                  <button 
                    key={link.href} 
                    onClick={() => handleLinkClick(link.href)}
                    className={`text-left text-lg font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                      link.label === "Start a Meal" ? "text-primary" : "text-foreground hover:text-primary"
                    }`}
                  >
                    {link.icon && <link.icon className="h-5 w-5" />}
                    {link.label}
                  </button>
                ))}
                {user ? (
                  <Button variant="destructive" className="w-full rounded-full" onClick={handleLogout}>
                    Logout
                  </Button>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link href="/auth" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full rounded-full border-primary text-primary">Log In</Button>
                    </Link>
                    <Link href="/auth" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-primary rounded-full">Get Support</Button>
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
