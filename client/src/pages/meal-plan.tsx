import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Utensils, Heart, ArrowRight } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

const PROTEINS = [
  { id: "chicken", label: "Chicken Breast" },
  { id: "tofu", label: "Tofu" },
  { id: "beans", label: "Legumes / Beans" },
  { id: "fish", label: "Fish" },
  { id: "eggs", label: "Eggs" },
  { id: "turkey", label: "Turkey" },
  { id: "tempeh", label: "Tempeh" },
  { id: "lentils", label: "Lentils" },
];

const FATS = [
  { id: "avocado", label: "Avocado" },
  { id: "nuts", label: "Nuts & Seeds" },
  { id: "olive_oil", label: "Olive Oil" },
  { id: "cheese", label: "Cheese" },
  { id: "butter", label: "Butter" },
  { id: "coconut_oil", label: "Coconut Oil" },
  { id: "greek_yogurt", label: "Greek Yogurt (Full Fat)" },
];

const STARCH = [
  { id: "rice", label: "Rice" },
  { id: "potato", label: "Potato" },
  { id: "quinoa", label: "Quinoa" },
  { id: "bread", label: "Whole Wheat Bread" },
  { id: "oats", label: "Oats" },
  { id: "pasta", label: "Pasta" },
  { id: "sweet_potato", label: "Sweet Potato" },
  { id: "couscous", label: "Couscous" },
];

const VITAMINS = [
  { id: "spinach", label: "Spinach (Vit A, K)" },
  { id: "berries", label: "Berries (Vit C)" },
  { id: "carrots", label: "Carrots (Beta Carotene)" },
  { id: "broccoli", label: "Broccoli (Vit C, K)" },
  { id: "bell_pepper", label: "Bell Pepper" },
  { id: "kale", label: "Kale" },
  { id: "apple", label: "Apple" },
  { id: "orange", label: "Orange" },
];

export default function MealPlanPage() {
  const [step, setStep] = useState<"type" | "build" | "record_before" | "record_after" | "complete">("type");
  const [mealType, setMealType] = useState<string>("");
  const [selections, setSelections] = useState({
    proteins: [] as string[],
    fats: [] as string[],
    starch: [] as string[],
    vitamins: [] as string[],
  });
  const [error, setError] = useState<string | null>(null);
  const [feelingsBefore, setFeelingsBefore] = useState("");
  const [feelingsAfter, setFeelingsAfter] = useState("");

  const handleSelection = (category: keyof typeof selections, id: string) => {
    setSelections(prev => {
      const current = prev[category];
      const next = current.includes(id) 
        ? current.filter(item => item !== id) 
        : [...current, id];
      return { ...prev, [category]: next };
    });
  };

  const validateMeal = () => {
    const missing = [];
    if (selections.proteins.length === 0) missing.push("proteins");
    if (selections.fats.length === 0) missing.push("fats");
    if (selections.starch.length === 0) missing.push("starch");
    if (selections.vitamins.length === 0) missing.push("vitamins");

    if (missing.length > 0) {
      setError(`You did not pick ${missing.join(", ")}. It is recommended to have this for a meal.`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleDoneMeal = () => {
    if (validateMeal()) {
      setStep("record_after");
    }
  };

  const handleFinishRecording = () => {
    // Save to local storage for "Past Meals" page including after feelings
    const newMeal = {
      id: Date.now(),
      type: mealType,
      date: new Date().toISOString(),
      selections: { ...selections },
      feelingsBefore,
      feelingsAfter,
    };
    const existing = JSON.parse(localStorage.getItem("nourish_meals") || "[]");
    localStorage.setItem("nourish_meals", JSON.stringify([newMeal, ...existing]));
    
    setStep("complete");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <AnimatePresence mode="wait">
          {step === "type" && (
            <motion.div
              key="type"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-border/50 shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Utensils className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle className="text-3xl font-serif">Start a Plan</CardTitle>
                  <CardDescription>Select the meal you'd like to plan for today.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Select onValueChange={(val) => setMealType(val)}>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Choose meal type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    className="w-full h-12 rounded-full bg-primary" 
                    disabled={!mealType}
                    onClick={() => setStep("record_before")}
                  >
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "record_before" && (
            <motion.div
              key="record_before"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">How are you feeling before your meal?</CardTitle>
                  <CardDescription>Take a moment to check in with your emotions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea 
                    placeholder="I feel anxious, hungry, neutral..." 
                    className="min-h-[120px] rounded-xl"
                    value={feelingsBefore}
                    onChange={(e) => setFeelingsBefore(e.target.value)}
                  />
                  <Button 
                    className="w-full h-12 rounded-full bg-primary"
                    onClick={() => setStep("build")}
                  >
                    Build My Meal
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "build" && (
            <motion.div
              key="build"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif font-bold capitalize">Building your {mealType}</h2>
                <p className="text-muted-foreground">Select ingredients to nourish your body.</p>
              </div>

              {error && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Balance Check</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Card className="border-border/50">
                <CardContent className="p-6 space-y-8">
                  <section>
                    <h3 className="font-serif text-xl mb-4 text-primary">Proteins</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PROTEINS.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors">
                          <Checkbox 
                            id={item.id} 
                            checked={selections.proteins.includes(item.id)}
                            onCheckedChange={() => handleSelection("proteins", item.id)}
                          />
                          <Label htmlFor={item.id} className="cursor-pointer flex-1">{item.label}</Label>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="font-serif text-xl mb-4 text-primary">Starch</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {STARCH.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors">
                          <Checkbox 
                            id={item.id} 
                            checked={selections.starch.includes(item.id)}
                            onCheckedChange={() => handleSelection("starch", item.id)}
                          />
                          <Label htmlFor={item.id} className="cursor-pointer flex-1">{item.label}</Label>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="font-serif text-xl mb-4 text-primary">Healthy Fats</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {FATS.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors">
                          <Checkbox 
                            id={item.id} 
                            checked={selections.fats.includes(item.id)}
                            onCheckedChange={() => handleSelection("fats", item.id)}
                          />
                          <Label htmlFor={item.id} className="cursor-pointer flex-1">{item.label}</Label>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="font-serif text-xl mb-4 text-primary">Vitamins & Fiber</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {VITAMINS.map(item => (
                        <div key={item.id} className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors">
                          <Checkbox 
                            id={item.id} 
                            checked={selections.vitamins.includes(item.id)}
                            onCheckedChange={() => handleSelection("vitamins", item.id)}
                          />
                          <Label htmlFor={item.id} className="cursor-pointer flex-1">{item.label}</Label>
                        </div>
                      ))}
                    </div>
                  </section>

                  <Button className="w-full h-12 rounded-full bg-primary" onClick={handleDoneMeal}>
                    Done with my meal
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "record_after" && (
            <motion.div
              key="record_after"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">How are you feeling after your meal?</CardTitle>
                  <CardDescription>Notice any changes in your body or mind.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea 
                    placeholder="I feel nourished, full, proud, overwhelmed..." 
                    className="min-h-[120px] rounded-xl"
                    value={feelingsAfter}
                    onChange={(e) => setFeelingsAfter(e.target.value)}
                  />
                  <Button 
                    className="w-full h-12 rounded-full bg-primary"
                    onClick={handleFinishRecording}
                  >
                    Finish Recording
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === "complete" && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="mx-auto bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-primary h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-serif font-bold text-foreground">Meal Recorded Successfully</h2>
                <p className="text-muted-foreground italic">"Every meal is an opportunity to nourish yourself with love."</p>
              </div>
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6 space-y-4 text-left">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">Before</span>
                    <p className="text-foreground italic">"{feelingsBefore || "No feelings recorded"}"</p>
                  </div>
                  <div className="border-t border-primary/10 pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">After</span>
                    <p className="text-foreground italic">"{feelingsAfter || "No feelings recorded"}"</p>
                  </div>
                </CardContent>
              </Card>
              <Button variant="outline" className="rounded-full px-8" onClick={() => window.location.href = "/"}>
                Return Home
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
