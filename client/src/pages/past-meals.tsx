import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

export default function PastMealsPage() {
  const user = JSON.parse(localStorage.getItem("nourish_user_session") || "{}");
  const allMeals = JSON.parse(localStorage.getItem("nourish_meals") || "[]");
  const meals = allMeals.filter((m: any) => m.userEmail === user.email);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-serif font-bold mb-8">Past Meals</h1>
        
        {meals.length === 0 ? (
          <p className="text-muted-foreground italic">No meals recorded yet. Start your journey by planning a meal.</p>
        ) : (
          <div className="grid gap-6">
            {meals.map((meal: any) => (
              <motion.div
                key={meal.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div>
                      <CardTitle className="capitalize font-serif text-2xl text-primary">{meal.type}</CardTitle>
                      <p className="text-sm text-muted-foreground">{format(new Date(meal.date), "PPP p")}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Ingredients</h4>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(meal.selections).flatMap(([cat, items]: [string, any]) => items).map((item: string) => (
                            <span key={item} className="bg-secondary/50 px-3 py-1 rounded-full text-sm capitalize">
                              {item.replace("_", " ")}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4 border-l pl-6 border-border/50">
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Reflections</h4>
                        <div className="space-y-3">
                          <div>
                            <span className="text-[10px] font-bold text-primary block">BEFORE</span>
                            <p className="text-sm italic text-foreground">"{meal.feelingsBefore}"</p>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-primary block">AFTER</span>
                            <p className="text-sm italic text-foreground">"{meal.feelingsAfter}"</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
