import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/home/hero";
import { DailyCheckIn } from "@/components/home/daily-check-in";
import { motion } from "framer-motion";
import { BookOpen, Instagram, ArrowRight, Newspaper } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <DailyCheckIn />
        
        {/* Simplified Entry Points for Journal, Articles, and Connect */}
        <section className="py-24 container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/journal">
              <Card className="border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm cursor-pointer group h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="font-serif text-2xl">Daily Journal</CardTitle>
                    <CardDescription>Reflect on your growth today.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    A safe, private space to capture your thoughts and feelings throughout your recovery journey.
                  </p>
                  <div className="mt-6 flex items-center text-primary font-bold gap-2">
                    Open Journal <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/articles">
              <Card className="border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm cursor-pointer group h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Newspaper className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="font-serif text-2xl">Articles</CardTitle>
                    <CardDescription>Expert insights & stories.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Read curated articles and professional guidance on your path to nourishment and healing.
                  </p>
                  <div className="mt-6 flex items-center text-primary font-bold gap-2">
                    Read Articles <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <a href="https://www.instagram.com/nourish.heals" target="_blank" rel="noopener noreferrer">
              <Card className="border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm cursor-pointer group h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="font-serif text-2xl">Connect</CardTitle>
                    <CardDescription>Follow our journey.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Join our community on Instagram for daily inspiration, shared stories, and professional insights.
                  </p>
                  <div className="mt-6 flex items-center text-primary font-bold gap-2">
                    Follow @nourish.heals <ArrowRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>
      </main>
      
      <footer className="bg-white border-t border-border/40 py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p className="mb-4">
            If you or someone you know is struggling with an eating disorder, please seek professional help.
          </p>
          <p>&copy; {new Date().getFullYear()} Nourish. Made with care.</p>
        </div>
      </footer>
    </div>
  );
}
