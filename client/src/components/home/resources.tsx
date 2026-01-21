import { useState, useEffect } from "react";
import { BookOpen, Newspaper, Calendar, HeartPulse, Plus, Link as LinkIcon, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export function Resources() {
  const [tools, setTools] = useState(() => {
    const saved = localStorage.getItem("nourish_tools");
    return saved ? JSON.parse(saved) : [
      {
        icon: "BookOpen",
        title: "Guided Journaling",
        description: "Prompts designed to help you process emotions and reflect on your journey.",
        link: "/journal"
      },
      {
        icon: "Newspaper",
        title: "Blogs",
        description: "Inspiring stories and professional advice to help you navigate your path to wellness.",
        link: "/blogs"
      },
      {
        icon: "HeartPulse",
        title: "Self-Care Tools",
        description: "Practical exercises and mindfulness techniques for daily emotional regulation.",
        link: "#",
        subTools: [] // Nested items will be stored here
      },
      {
        icon: "Calendar",
        title: "Meal Planning",
        description: "Gentle structure to help remove the anxiety around meal times.",
        link: "/plan"
      },
    ];
  });

  const [newTitle, setNewTitle] = useState("");
  const [newLink, setNewLink] = useState("");
  const [showSubTools, setShowSubTools] = useState(false);

  const handleAddTool = () => {
    const newSubTool = {
      title: newTitle,
      link: newLink
    };
    
    const updated = tools.map((tool: any) => {
      if (tool.title === "Self-Care Tools") {
        return {
          ...tool,
          subTools: [...(tool.subTools || []), newSubTool]
        };
      }
      return tool;
    });
    
    setTools(updated);
    localStorage.setItem("nourish_tools", JSON.stringify(updated));
    setNewTitle("");
    setNewLink("");
  };

  const iconMap: Record<string, any> = {
    BookOpen,
    Newspaper,
    Calendar,
    HeartPulse,
    LinkIcon
  };

  const isCreator = true; 

  return (
    <section className="py-24 container mx-auto px-4" id="resources">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Tools for Recovery</h2>
          <p className="text-muted-foreground">
            We've curated a set of tools to support you at every step of your healing process.
          </p>
        </div>
        
        {isCreator && (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="rounded-full border-primary/20 hover:bg-primary/5">
                <Plus className="mr-2 h-4 w-4" /> Add Self-Care Tool
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-3xl">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">Add New Self-Care Link</DialogTitle>
                <CardDescription>This link will be added to the Self-Care Tools section.</CardDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Tool Name</Label>
                  <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g., Mindfulness Guide" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label>Link URL</Label>
                  <Input value={newLink} onChange={(e) => setNewLink(e.target.value)} placeholder="https://..." className="rounded-xl" />
                </div>
                <Button className="w-full rounded-full" onClick={handleAddTool} disabled={!newTitle || !newLink}>
                  Add to Self-Care
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((item: any, i: number) => {
          const Icon = iconMap[item.icon] || LinkIcon;
          const isExternal = item.link && item.link.startsWith("http");
          const hasSubTools = item.subTools && item.subTools.length > 0;
          
          if (item.title === "Self-Care Tools") {
            return (
              <Card key={i} className="border-border/50 bg-white/50 backdrop-blur-sm h-full flex flex-col">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                  
                  {hasSubTools && (
                    <div className="pt-4 border-t border-border/50 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-widest text-primary/70">Your Resources</p>
                      <div className="space-y-1">
                        {item.subTools.map((sub: any, idx: number) => (
                          <a 
                            key={idx} 
                            href={sub.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-2 rounded-lg hover:bg-primary/5 text-sm group transition-colors"
                          >
                            <span className="font-medium group-hover:text-primary transition-colors">{sub.title}</span>
                            <ExternalLink className="h-3 w-3 text-muted-foreground" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {!hasSubTools && (
                    <p className="text-sm italic text-muted-foreground pt-4 border-t border-border/50 text-center">
                      No custom tools added yet.
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          }

          return (
            <a key={i} href={item.link} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined}>
              <Card className="border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm cursor-pointer h-full group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-serif text-xl">{item.title}</CardTitle>
                    {isExternal && <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </a>
          );
        })}
      </div>
    </section>
  );
}
