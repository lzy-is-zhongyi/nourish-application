import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, ArrowRight, ArrowLeft } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  excerpt: string;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([
    {
      id: 1,
      title: "Finding Peace with Food",
      author: "Sarah J.",
      date: "2024-03-15",
      excerpt: "My journey from anxiety to acceptance and how I learned to listen to my body...",
      content: "For a long time, food felt like the enemy. Every meal was a negotiation, every bite a battle. But recovery taught me that food isn't just fuel—it's nourishment for the soul. I started small, practicing gratitude before each meal. I learned that my body isn't a project to be fixed, but a home to be cared for. If you're struggling today, please know that peace is possible. It starts with one gentle step at a time."
    },
    {
      id: 2,
      title: "Self-Compassion in Recovery",
      author: "Dr. Miller",
      date: "2024-03-12",
      excerpt: "Why being kind to yourself is the most important tool in your healing toolkit...",
      content: "In my years of practice, I've seen that the harshest critic we face is often ourselves. In recovery, self-compassion isn't just a 'nice to have'—it's a clinical necessity. When we stumble, our instinct is often to punish. But healing happens in a climate of kindness, not shame. Try treating yourself with the same gentleness you would offer a dear friend. Your journey is valid, and you deserve your own compassion."
    }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [author, setAuthor] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  const handleCreateBlog = () => {
    const post: BlogPost = {
      id: Date.now(),
      title: newTitle,
      author: author || "Anonymous",
      date: new Date().toISOString().split('T')[0],
      excerpt: newContent.slice(0, 100) + "...",
      content: newContent
    };
    setBlogs([post, ...blogs]);
    setNewTitle("");
    setNewContent("");
    setAuthor("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <AnimatePresence mode="wait">
          {!selectedBlog ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                  <h1 className="text-4xl font-serif font-bold">Nourish Blogs</h1>
                  <p className="text-muted-foreground mt-2">Shared stories and professional insights.</p>
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-full bg-primary hover:bg-primary/90">
                      <Plus className="mr-2 h-4 w-4" /> Create Blog Post
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-xl rounded-3xl">
                    <DialogHeader>
                      <DialogTitle className="font-serif text-2xl">Share Your Story</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Post title" className="rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Author</Label>
                        <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name (optional)" className="rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label>Content</Label>
                        <Textarea value={newContent} onChange={(e) => setNewContent(e.target.value)} placeholder="Write your post..." className="min-h-[200px] rounded-xl" />
                      </div>
                      <Button className="w-full rounded-full h-11" onClick={handleCreateBlog} disabled={!newTitle || !newContent}>
                        Publish Post
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid gap-8">
                {blogs.map((post) => (
                  <motion.article 
                    key={post.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group"
                  >
                    <Card className="border-border/50 hover:border-primary/20 transition-all hover:shadow-lg rounded-3xl overflow-hidden">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-4 text-xs font-bold text-primary uppercase tracking-widest mb-4">
                          <span>{post.date}</span>
                          <span className="w-1 h-1 rounded-full bg-primary/30" />
                          <span>By {post.author}</span>
                        </div>
                        <h2 className="text-2xl font-serif font-bold group-hover:text-primary transition-colors mb-4">{post.title}</h2>
                        <p className="text-muted-foreground leading-relaxed mb-6">{post.excerpt}</p>
                        <Button 
                          variant="link" 
                          onClick={() => setSelectedBlog(post)}
                          className="p-0 h-auto text-primary font-bold hover:no-underline flex items-center gap-2"
                        >
                          Read Full Story <ArrowRight className="h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Button 
                variant="ghost" 
                onClick={() => setSelectedBlog(null)}
                className="mb-8 text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Blogs
              </Button>

              <article className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border/50">
                <div className="flex items-center gap-4 text-xs font-bold text-primary uppercase tracking-widest mb-6">
                  <span>{selectedBlog.date}</span>
                  <span className="w-1 h-1 rounded-full bg-primary/30" />
                  <span>By {selectedBlog.author}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-foreground">{selectedBlog.title}</h1>
                <div className="prose prose-primary max-w-none">
                  <p className="text-lg text-foreground/80 leading-relaxed whitespace-pre-wrap italic mb-8 border-l-4 border-primary/20 pl-6">
                    {selectedBlog.excerpt}
                  </p>
                  <p className="text-lg text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedBlog.content}
                  </p>
                </div>
                
                <div className="mt-12 pt-8 border-t border-border/50 text-center">
                  <p className="text-muted-foreground italic mb-6">Thank you for reading this story from our community.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedBlog(null)}
                    className="rounded-full px-8"
                  >
                    Discover more stories
                  </Button>
                </div>
              </article>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
