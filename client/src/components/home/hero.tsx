import { motion } from "framer-motion";
import { ArrowRight, Heart, Shield, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import heroImage from "@assets/generated_images/abstract_calming_watercolor_shapes_in_sage_and_peach.png";
import { useEffect, useState } from "react";

export function Hero() {
  const [, setLocation] = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem("nourish_user_session");
    setIsLoggedIn(!!session);
  }, []);

  const handleStartJourney = () => {
    if (isLoggedIn) {
      setLocation("/plan");
    } else {
      setLocation("/auth");
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit text-sm font-medium text-primary">
              <Sun className="h-4 w-4 text-primary" />
              <span>A safe space for recovery</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight">
              Healing begins with <span className="text-primary italic">gentleness</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Nourish is your companion in navigating eating disorder recovery. 
              Find support, track your journey, and rediscover a peaceful relationship with food.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={handleStartJourney}
                className="rounded-full bg-primary text-white hover:bg-primary/90 h-12 px-8 text-base cursor-pointer"
              >
                Start Your Journey
              </Button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="lg" className="rounded-full border-primary/20 text-foreground hover:bg-secondary/30 h-12 px-8 text-base group">
                    Learn More 
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="rounded-3xl sm:max-w-lg p-8">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-3xl mb-4">Our Philosophy</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6 text-muted-foreground leading-relaxed">
                    <p>
                      For many people, food planning tools do more harm than good. They focus on restriction, numbers, and “control” — often ignoring mental health, medical context, and recovery.
                    </p>
                    <p>
                      We believe nutrition tools should:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-foreground">
                      <li>Support adequate nourishment</li>
                      <li>Encourage balance, not perfection</li>
                      <li>Be gentle, transparent, and ethical</li>
                    </ul>
                    <p className="pt-4 border-t border-border/50">
                      This platform was designed to put <strong className="text-primary italic">wellbeing first</strong>.
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="flex items-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                <span>Compassionate Care</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>Private & Secure</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-primary/10">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay z-10" />
              <img 
                src={heroImage} 
                alt="Calming watercolor abstract art" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-12 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-white/20 max-w-[200px] z-20"
            >
              <p className="font-serif italic text-primary text-lg">"One day at a time."</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
