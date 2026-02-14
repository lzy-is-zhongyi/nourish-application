import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Utensils, Heart, ArrowRight, Soup, Drumstick, Salad, Wheat, Fish, Coffee, Pizza, Croissant, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

const PROTEINS = [
  { id: "chicken", label: "Chicken Breast", icon: Drumstick },
  { id: "tofu", label: "Tofu", icon: Soup },
  { id: "beans", label: "Legumes / Beans", icon: Soup },
  { id: "fish", label: "Fish", icon: Fish },
  { id: "eggs", label: "Eggs", icon: Utensils },
  { id: "turkey", label: "Turkey", icon: Drumstick },
  { id: "tempeh", label: "Tempeh", icon: Soup },
  { id: "lentils", label: "Lentils", icon: Soup },
];

const FATS = [
  { id: "avocado", label: "Avocado", icon: Salad },
  { id: "nuts", label: "Nuts & Seeds", icon: Soup },
  { id: "olive_oil", label: "Olive Oil", icon: Utensils },
  { id: "cheese", label: "Cheese", icon: Pizza },
  { id: "butter", label: "Butter", icon: Croissant },
  { id: "coconut_oil", label: "Coconut Oil", icon: Utensils },
  { id: "greek_yogurt", label: "Greek Yogurt (Full Fat)", icon: Coffee },
];

const STARCH = [
  { id: "rice", label: "Rice", icon: Wheat },
  { id: "potato", label: "Potato", icon: Salad },
  { id: "quinoa", label: "Quinoa", icon: Wheat },
  { id: "bread", label: "Whole Wheat Bread", icon: Croissant },
  { id: "oats", label: "Oats", icon: Coffee },
  { id: "pasta", label: "Pasta", icon: Wheat },
  { id: "sweet_potato", label: "Sweet Potato", icon: Salad },
  { id: "couscous", label: "Couscous", icon: Wheat },
];

const VITAMINS = [
  { id: "spinach", label: "Spinach (Vit A, K)", icon: Salad },
  { id: "berries", label: "Berries (Vit C)", icon: Salad },
  { id: "carrots", label: "Carrots (Beta Carotene)", icon: Salad },
  { id: "broccoli", label: "Broccoli (Vit C, K)", icon: Salad },
  { id: "bell_pepper", label: "Bell Pepper", icon: Salad },
  { id: "kale", label: "Kale", icon: Salad },
  { id: "apple", label: "Apple", icon: Salad },
  { id: "orange", label: "Orange", icon: Salad },
];

const CATEGORIES = {
  proteins: PROTEINS,
  fats: FATS,
  starch: STARCH,
  vitamins: VITAMINS
};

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
  const [recommendation, setRecommendation] = useState<{
    selections: typeof selections;
    message: string;
    items: string[];
  } | null>(null);

  useEffect(() => {
    if (step === "type" && mealType) {
      const existing = JSON.parse(localStorage.getItem("nourish_meals") || "[]");
      const pastMeal = existing.find((m: any) => m.type === mealType);
      
      if (pastMeal && pastMeal.feelingsAfter.toLowerCase().match(/(good|better|happy|nourish|great|improve|satisfied|full|proud)/)) {
        const itemsList: string[] = [];
        Object.entries(pastMeal.selections).forEach(([cat, ids]: [any, any]) => {
          const categoryItems = CATEGORIES[cat as keyof typeof CATEGORIES];
          ids.forEach((id: string) => {
            const item = categoryItems.find(i => i.id === id);
            if (item) itemsList.push(item.label);
          });
        });

        setRecommendation({
          selections: pastMeal.selections,
          message: `Last time this meal made you improve your feelings! We recommend trying it again.`,
          items: itemsList
        });
      } else {
        setRecommendation(null);
      }
    }
  }, [mealType, step]);

  const handleSelection = (category: keyof typeof selections, id: string) => {
    setSelections(prev => {
      const current = prev[category];
      const next = current.includes(id) 
        ? current.filter(item => item !== id) 
        : [...current, id];
      return { ...prev, [category]: next };
    });
  };

  const applyRecommendation = () => {
    if (recommendation) {
      setSelections(recommendation.selections);
      setStep("record_before");
    }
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
    const user = JSON.parse(localStorage.getItem("nourish_user_session") || "{}");
    const newMeal = {
      id: Date.now(),
      type: mealType,
      date: new Date().toISOString(),
      selections: { ...selections },
      feelingsBefore,
      feelingsAfter,
      userEmail: user.email,
    };
    const existing = JSON.parse(localStorage.getItem("nourish_meals") || "[]");
    localStorage.setItem("nourish_meals", JSON.stringify([newMeal, ...existing]));
    
    setStep("complete");
  };

  const getSelectedItems = () => {
    const allSelected: any[] = [];
    Object.entries(selections).forEach(([category, ids]) => {
      const categoryItems = CATEGORIES[category as keyof typeof CATEGORIES];
      ids.forEach((id, idx) => {
        const item = categoryItems.find(i => i.id === id);
        if (item) {
          allSelected.push({ ...item, category, indexInCategory: idx });
        }
      });
    });
    return allSelected;
  };

  const selectedItems = getSelectedItems();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <AnimatePresence mode="wait">
          {step === "type" && (
            <motion.div
              key="type"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto space-y-6"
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
                  
                  <AnimatePresence>
                    {recommendation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <Card className="bg-primary/5 border-primary/20 overflow-hidden">
                          <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                            <div className="flex items-center gap-2 text-primary">
                              <Sparkles className="h-5 w-5" />
                              <span className="font-bold text-sm uppercase tracking-wider">Smart Recommendation</span>
                            </div>
                            <p className="text-base font-medium text-foreground leading-relaxed italic">
                              "{recommendation.message}"
                            </p>
                            
                            <div className="w-full space-y-2 py-2">
                              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Previous Contents:</p>
                              <div className="flex flex-wrap justify-center gap-2">
                                {recommendation.items.map((item, i) => (
                                  <span key={i} className="px-3 py-1 bg-white border border-primary/10 rounded-full text-xs font-medium text-primary shadow-sm">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <Button 
                              variant="default" 
                              className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-md transition-all group"
                              onClick={applyRecommendation}
                            >
                              Apply this meal plan <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button 
                    className="w-full h-12 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all font-bold" 
                    disabled={!mealType}
                    onClick={() => setStep("record_before")}
                  >
                    Start New Plan <ArrowRight className="ml-2 h-4 w-4" />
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
              className="max-w-2xl mx-auto"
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
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-serif font-bold capitalize">Building your {mealType}</h2>
                <p className="text-muted-foreground">Select ingredients to nourish your body.</p>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 items-start relative">
                <div className="lg:sticky lg:top-24 w-full lg:w-[400px] space-y-6 flex-shrink-0">
                  <div className="relative aspect-square w-full max-w-[350px] mx-auto flex items-center justify-center">
                    <div className="relative w-full h-full rounded-full bg-white shadow-2xl border-8 border-secondary/20 overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_0%,transparent_70%)]" />
                      <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-0 right-0 h-px bg-foreground" />
                        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-foreground" />
                      </div>

                      <AnimatePresence>
                        {selectedItems.map((item) => {
                          const Icon = item.icon;
                          let top = 0; let left = 0;
                          if (item.category === "vitamins") { top = 25; left = 25; }
                          if (item.category === "starch") { top = 25; left = 75; }
                          if (item.category === "proteins") { top = 75; left = 25; }
                          if (item.category === "fats") { top = 75; left = 75; }
                          const angle = (item.indexInCategory * 60) * (Math.PI / 180);
                          const radius = item.indexInCategory > 0 ? 15 : 0;
                          const offsetX = Math.cos(angle) * radius;
                          const offsetY = Math.sin(angle) * radius;

                          return (
                            <motion.div
                              key={`${item.category}-${item.id}`}
                              initial={{ scale: 0, opacity: 0, rotate: -20 }}
                              animate={{ scale: 1, opacity: 1, rotate: 0 }}
                              exit={{ scale: 0, opacity: 0 }}
                              className="absolute flex flex-col items-center z-10"
                              style={{ top: `${top + offsetY}%`, left: `${left + offsetX}%`, x: '-50%', y: '-50%' }}
                            >
                              <div className="bg-primary/20 p-2.5 rounded-full text-primary shadow-sm border border-primary/10">
                                <Icon className="h-7 w-7" />
                              </div>
                              <span className="text-[9px] font-bold uppercase tracking-tighter text-center max-w-[60px] leading-tight text-foreground bg-white/90 px-1.5 py-0.5 rounded shadow-sm mt-1">
                                {item.label}
                              </span>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                      {selectedItems.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 flex-col gap-3">
                          <Utensils className="h-12 w-12" />
                          <p className="text-sm font-medium italic">Your plate is empty</p>
                        </div>
                      )}
                    </div>
                    <div className="absolute -top-4 left-4 text-[10px] font-bold text-primary uppercase tracking-widest bg-white shadow-md border border-primary/20 px-3 py-1 rounded-full z-20">Vitamins</div>
                    <div className="absolute -top-4 right-4 text-[10px] font-bold text-primary uppercase tracking-widest bg-white shadow-md border border-primary/20 px-3 py-1 rounded-full z-20">Starch</div>
                    <div className="absolute -bottom-4 left-4 text-[10px] font-bold text-primary uppercase tracking-widest bg-white shadow-md border border-primary/20 px-3 py-1 rounded-full z-20">Proteins</div>
                    <div className="absolute -bottom-4 right-4 text-[10px] font-bold text-primary uppercase tracking-widest bg-white shadow-md border border-primary/20 px-3 py-1 rounded-full z-20">Fats</div>
                  </div>
                  {error && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                      <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive rounded-2xl shadow-sm">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-xs font-medium">{error}</AlertDescription>
                      </Alert>
                    </motion.div>
                  )}
                </div>

                <div className="w-full lg:flex-1 space-y-6">
                  <Card className="border-border/50 shadow-xl rounded-3xl overflow-hidden bg-white/50 backdrop-blur-sm">
                    <CardContent className="p-6 space-y-10">
                      <section>
                        <h3 className="font-serif text-2xl mb-6 text-primary border-b border-primary/10 pb-2">Proteins</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {PROTEINS.map(item => (
                            <div 
                              key={item.id} 
                              onClick={() => handleSelection("proteins", item.id)}
                              className={`flex items-center space-x-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                selections.proteins.includes(item.id) 
                                ? "bg-primary/10 border-primary shadow-md transform scale-[1.02]" 
                                : "bg-white border-transparent hover:border-primary/20 hover:shadow-sm"
                              }`}
                            >
                              <Checkbox id={item.id} checked={selections.proteins.includes(item.id)} className="pointer-events-none rounded-full" />
                              <Label htmlFor={item.id} className="cursor-pointer flex-1 font-semibold text-base">{item.label}</Label>
                              <item.icon className={`h-5 w-5 ${selections.proteins.includes(item.id) ? "text-primary" : "text-muted-foreground"}`} />
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h3 className="font-serif text-2xl mb-6 text-primary border-b border-primary/10 pb-2">Starch</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {STARCH.map(item => (
                            <div 
                              key={item.id} 
                              onClick={() => handleSelection("starch", item.id)}
                              className={`flex items-center space-x-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                selections.starch.includes(item.id) 
                                ? "bg-primary/10 border-primary shadow-md transform scale-[1.02]" 
                                : "bg-white border-transparent hover:border-primary/20 hover:shadow-sm"
                              }`}
                            >
                              <Checkbox id={item.id} checked={selections.starch.includes(item.id)} className="pointer-events-none rounded-full" />
                              <Label htmlFor={item.id} className="cursor-pointer flex-1 font-semibold text-base">{item.label}</Label>
                              <item.icon className={`h-5 w-5 ${selections.starch.includes(item.id) ? "text-primary" : "text-muted-foreground"}`} />
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h3 className="font-serif text-2xl mb-6 text-primary border-b border-primary/10 pb-2">Healthy Fats</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {FATS.map(item => (
                            <div 
                              key={item.id} 
                              onClick={() => handleSelection("fats", item.id)}
                              className={`flex items-center space-x-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                selections.fats.includes(item.id) 
                                ? "bg-primary/10 border-primary shadow-md transform scale-[1.02]" 
                                : "bg-white border-transparent hover:border-primary/20 hover:shadow-sm"
                              }`}
                            >
                              <Checkbox id={item.id} checked={selections.fats.includes(item.id)} className="pointer-events-none rounded-full" />
                              <Label htmlFor={item.id} className="cursor-pointer flex-1 font-semibold text-base">{item.label}</Label>
                              <item.icon className={`h-5 w-5 ${selections.fats.includes(item.id) ? "text-primary" : "text-muted-foreground"}`} />
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h3 className="font-serif text-2xl mb-6 text-primary border-b border-primary/10 pb-2">Vitamins & Fiber</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {VITAMINS.map(item => (
                            <div 
                              key={item.id} 
                              onClick={() => handleSelection("vitamins", item.id)}
                              className={`flex items-center space-x-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                selections.vitamins.includes(item.id) 
                                ? "bg-primary/10 border-primary shadow-md transform scale-[1.02]" 
                                : "bg-white border-transparent hover:border-primary/20 hover:shadow-sm"
                              }`}
                            >
                              <Checkbox id={item.id} checked={selections.vitamins.includes(item.id)} className="pointer-events-none rounded-full" />
                              <Label htmlFor={item.id} className="cursor-pointer flex-1 font-semibold text-base">{item.label}</Label>
                              <item.icon className={`h-5 w-5 ${selections.vitamins.includes(item.id) ? "text-primary" : "text-muted-foreground"}`} />
                            </div>
                          ))}
                        </div>
                      </section>
                    </CardContent>
                    <div className="p-8 bg-white border-t border-border/50 sticky bottom-0 z-30">
                      <Button className="w-full h-14 rounded-full bg-primary text-lg font-bold shadow-lg shadow-primary/20" onClick={handleDoneMeal}>
                        Done with my meal
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {step === "record_after" && (
            <motion.div
              key="record_after"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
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
              className="text-center space-y-6 max-w-2xl mx-auto"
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
