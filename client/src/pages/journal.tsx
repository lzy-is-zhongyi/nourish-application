import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { PenLine, History } from "lucide-react";

export default function JournalPage() {
  const user = JSON.parse(localStorage.getItem("nourish_user_session") || "{}");
  const allEntries = JSON.parse(localStorage.getItem("nourish_journal") || "[]");
  const [entries, setEntries] = useState<any[]>(allEntries.filter((e: any) => e.userEmail === user.email));
  const [newEntry, setNewEntry] = useState("");

  const handleSave = () => {
    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      content: newEntry,
      userEmail: user.email,
    };
    const updated = [entry, ...allEntries];
    localStorage.setItem("nourish_journal", JSON.stringify(updated));
    setEntries(updated.filter((e: any) => e.userEmail === user.email));
    setNewEntry("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Daily Journal</h1>
          <p className="text-muted-foreground">A safe space for your thoughts, reflections, and growth.</p>
        </div>

        <Card className="border-border/50 shadow-lg mb-12">
          <CardHeader className="flex flex-row items-center gap-3">
            <PenLine className="text-primary h-5 w-5" />
            <CardTitle className="font-serif">New Entry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="What's on your mind today?" 
              className="min-h-[200px] rounded-2xl"
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
            />
            <Button 
              className="w-full h-12 rounded-full bg-primary"
              disabled={!newEntry}
              onClick={handleSave}
            >
              Save Entry
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <History className="h-4 w-4" />
            <h2 className="font-semibold uppercase text-xs tracking-widest">Previous Entries</h2>
          </div>
          
          {entries.length === 0 ? (
            <p className="text-center text-muted-foreground italic py-12 bg-secondary/20 rounded-3xl">
              Your entries will appear here. Start writing whenever you're ready.
            </p>
          ) : (
            entries.map((entry) => (
              <motion.div key={entry.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="border-border/40 bg-white/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <p className="text-xs font-bold text-primary mb-3">
                      {format(new Date(entry.date), "PPP p")}
                    </p>
                    <p className="text-foreground leading-relaxed whitespace-pre-wrap">{entry.content}</p>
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
