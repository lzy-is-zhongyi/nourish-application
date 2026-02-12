import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Newspaper, ShieldCheck } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const ADMIN_EMAIL = "alinaliu0812@gmail.com";

interface Article {
  id: number;
  title: string;
  content: string;
  date: string;
}

export default function ArticlesPage() {
  const [user, setUser] = useState<any>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    const session = localStorage.getItem("nourish_user_session");
    if (session) {
      setUser(JSON.parse(session));
    }
    const saved = JSON.parse(localStorage.getItem("nourish_articles") || "[]");
    setArticles(saved);
  }, []);

  const isAdmin = user?.email === ADMIN_EMAIL;

  const handleAddArticle = () => {
    if (!newTitle || !newContent) return;
    const article: Article = {
      id: Date.now(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString(),
    };
    const updated = [article, ...articles];
    setArticles(updated);
    localStorage.setItem("nourish_articles", JSON.stringify(updated));
    setNewTitle("");
    setNewContent("");
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-serif font-bold text-foreground">Articles</h1>
            <p className="text-muted-foreground">Expert insights and community stories on nourishment and healing.</p>
          </div>
          {isAdmin && (
            <Button 
              onClick={() => setShowForm(!showForm)} 
              className="rounded-full bg-primary flex items-center gap-2 h-12 px-6"
            >
              <Plus className="h-4 w-4" /> Add Article
            </Button>
          )}
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-12"
            >
              <Card className="border-primary/20 shadow-xl overflow-hidden bg-primary/5">
                <CardHeader className="bg-primary/10 border-b border-primary/10">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="font-bold text-sm uppercase tracking-wider">Admin Editor</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <Input 
                    placeholder="Article Title" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="h-12 rounded-xl text-lg font-serif"
                  />
                  <Textarea 
                    placeholder="Write your article content here..." 
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="min-h-[200px] rounded-xl text-base"
                  />
                  <div className="flex justify-end gap-3 pt-2">
                    <Button variant="ghost" onClick={() => setShowForm(false)} className="rounded-full">Cancel</Button>
                    <Button onClick={handleAddArticle} className="rounded-full px-8">Publish Article</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-8">
          {articles.length === 0 ? (
            <div className="text-center py-20 bg-secondary/10 rounded-3xl border border-dashed border-border">
              <Newspaper className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground font-medium italic">No articles have been published yet.</p>
            </div>
          ) : (
            articles.map((article) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-border/50 hover:shadow-lg transition-all duration-300 rounded-3xl overflow-hidden bg-white/50 backdrop-blur-sm">
                  <CardHeader className="space-y-2 pb-2">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest">{article.date}</div>
                    <CardTitle className="text-2xl font-serif font-bold group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {article.content}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
