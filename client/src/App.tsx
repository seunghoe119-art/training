import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CategoryDetail from "@/pages/category-detail";
import Profile from "@/pages/profile";
import DrillCounter from "@/pages/drill-counter";
import CalendarPage from "@/pages/calendar";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/profile" component={Profile} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/category/:categoryId">
        {(params) => <CategoryDetail categoryId={params.categoryId} />}
      </Route>
      <Route path="/drill/:drillId">
        {(params) => <DrillCounter drillId={params.drillId} drillName={new URLSearchParams(window.location.search).get('name') || undefined} />}
      </Route>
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
