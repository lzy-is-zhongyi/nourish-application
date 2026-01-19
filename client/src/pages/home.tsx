import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/home/hero";
import { DailyCheckIn } from "@/components/home/daily-check-in";
import { Resources } from "@/components/home/resources";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <DailyCheckIn />
        <Resources />
      </main>
      
      <footer className="bg-white border-t border-border/40 py-12 mt-12">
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
