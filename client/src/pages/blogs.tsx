import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, ArrowRight } from "lucide-react";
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
      content: "Full content here..."
    },
    {
      id: 2,
      title: "Self-Compassion in Recovery",
      author: "Dr. Miller",
      date: "2024-03-12",
      excerpt: "Why being kind to yourself is the most important tool in your healing toolkit...",
      content: "Full content here..."
    }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [author, setAuthor] = useState("");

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
                  <Button variant="link" className="p-0 h-auto text-primary font-bold hover:no-underline flex items-center gap-2">
                    Read Full Story <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      </main>
    </div>
  );
}
