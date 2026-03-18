import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Tuotteet from "./pages/Tuotteet";
import Ilmalampopumput from "./pages/Ilmalampopumput";
import Kumppanit from "./pages/Kumppanit";
import Referenssit from "./pages/Referenssit";
import Tarjouspyynto from "./pages/Tarjouspyynto";
import Yhteys from "./pages/Yhteys";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tuotteet" component={Tuotteet} />
      <Route path="/ilmalampopumput" component={Ilmalampopumput} />
      <Route path="/kumppanit" component={Kumppanit} />
      <Route path="/referenssit" component={Referenssit} />
      <Route path="/tarjouspyynto" component={Tarjouspyynto} />
      <Route path="/yhteys" component={Yhteys} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
