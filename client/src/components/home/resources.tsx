import { BookOpen, Users, Phone, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function Resources() {
  const resources = [
    {
      icon: BookOpen,
      title: "Guided Journaling",
      description: "Prompts designed to help you process emotions and reflect on your journey.",
    },
    {
      icon: Users,
      title: "Community Circles",
      description: "Join safe, moderated support groups with others who understand.",
    },
    {
      icon: Phone,
      title: "Crisis Support",
      description: "24/7 access to professional helpline when you need immediate assistance.",
    },
    {
      icon: Calendar,
      title: "Meal Planning",
      description: "Gentle structure to help remove the anxiety around meal times.",
    },
  ];

  return (
    <section className="py-24 container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Tools for Recovery</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We've curated a set of tools to support you at every step of your healing process.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((item, i) => (
          <Card key={i} className="border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <item.icon className="h-6 w-6" />
              </div>
              <CardTitle className="font-serif text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                {item.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
