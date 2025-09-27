import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import Home from "@/pages/Home";
import Statistics from "@/pages/Statistics";
import Irrigation from "@/pages/Irrigation";
import Crops from "@/pages/Crops";
import Plants from "@/pages/Plants";
import VerticalFarming from "@/pages/VerticalFarming";
import Diseases from "@/pages/Diseases";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/statistics" component={Statistics} />
      <Route path="/irrigation" component={Irrigation} />
      <Route path="/crops" component={Crops} />
      <Route path="/plants" component={Plants} />
      <Route path="/vertical-farming" component={VerticalFarming} />
      <Route path="/diseases" component={Diseases} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-background text-foreground">
              <Header />
              <Router />
              <Toaster />
            </div>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
