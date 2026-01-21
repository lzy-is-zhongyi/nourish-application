import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AuthPage from "@/pages/auth";
import MealPlanPage from "@/pages/meal-plan";
import PastMealsPage from "@/pages/past-meals";
import BlogsPage from "@/pages/blogs";
import JournalPage from "@/pages/journal";
import ResourcesPage from "@/pages/resources";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/plan" component={MealPlanPage} />
      <Route path="/past-meals" component={PastMealsPage} />
      <Route path="/blogs" component={BlogsPage} />
      <Route path="/journal" component={JournalPage} />
      <Route path="/resources" component={ResourcesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
