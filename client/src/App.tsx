import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AuthPage from "@/pages/auth";
import MealPlanPage from "@/pages/meal-plan";
import PastMealsPage from "@/pages/past-meals";
import JournalPage from "@/pages/journal";
import ArticlesPage from "@/pages/articles";
import { useEffect, useState } from "react";

function ProtectedRoute({ component: Component, ...rest }: any) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("nourish_user_session");
    setIsAuthenticated(!!session);
  }, []);

  if (isAuthenticated === null) return null;

  return isAuthenticated ? <Component {...rest} /> : <Redirect to="/auth" />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/plan">
        {(params) => <ProtectedRoute component={MealPlanPage} {...params} />}
      </Route>
      <Route path="/past-meals">
        {(params) => <ProtectedRoute component={PastMealsPage} {...params} />}
      </Route>
      <Route path="/journal">
        {(params) => <ProtectedRoute component={JournalPage} {...params} />}
      </Route>
      <Route path="/articles" component={ArticlesPage} />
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
