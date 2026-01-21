import { Navbar } from "@/components/layout/navbar";
import { Resources } from "@/components/home/resources";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <div className="pt-12 text-center">
          <h1 className="text-4xl font-serif font-bold">Resources</h1>
          <p className="text-muted-foreground mt-2">Explore our collection of self-care tools and guides.</p>
        </div>
        <Resources />
      </main>
      <footer className="bg-white border-t border-border/40 py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Nourish. Made with care.</p>
        </div>
      </footer>
    </div>
  );
}
