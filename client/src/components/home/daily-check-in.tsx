import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function DailyCheckIn() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  
  const moods = [
    { emoji: "😔", label: "Struggling" },
    { emoji: "😐", label: "Okay" },
    { emoji: "😌", label: "Calm" },
    { emoji: "💪", label: "Strong" },
    { emoji: "✨", label: "Hopeful" },
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-foreground mb-4">How are you feeling today?</h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Take a moment to check in with yourself. No judgment, just awareness.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {moods.map((mood) => (
            <motion.button
              key={mood.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMood(mood.label)}
              className={cn(
                "flex flex-col items-center justify-center w-24 h-24 rounded-2xl border transition-all duration-300",
                selectedMood === mood.label
                  ? "bg-white border-primary shadow-lg ring-2 ring-primary/20"
                  : "bg-white/50 border-transparent hover:bg-white hover:border-primary/30 hover:shadow-md"
              )}
            >
              <span className="text-3xl mb-2">{mood.emoji}</span>
              <span className="text-sm font-medium text-foreground">{mood.label}</span>
              {selectedMood === mood.label && (
                <div className="absolute top-2 right-2 text-primary">
                  <Check className="h-3 w-3" />
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {selectedMood && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 bg-white rounded-xl inline-block shadow-sm border border-border/50"
          >
            <p className="text-foreground">
              Thank you for checking in. Remember, it's okay to feel <span className="font-semibold text-primary lowercase">{selectedMood}</span>.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
