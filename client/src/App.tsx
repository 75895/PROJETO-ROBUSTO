import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Ingredientes from "./pages/Ingredientes";
import FichasTecnicas from "./pages/FichasTecnicas";
import Relatorios from "./pages/Relatorios";
import Cardapios from "./pages/Cardapios";
import Inventario from "./pages/Inventario";
import Produtos from "./pages/Produtos";
import Insumos from "./pages/Insumos";
import Mesas from "./pages/Mesas";
import PDV from "./pages/PDV";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/login"} component={Login} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/ingredientes"} component={Ingredientes} />
      <Route path={"/fichas-tecnicas"} component={FichasTecnicas} />
      <Route path={"/relatorios"} component={Relatorios} />
      <Route path={"/cardapios"} component={Cardapios} />
      <Route path={"/inventario"} component={Inventario} />
      <Route path={"/produtos"} component={Produtos} />
      <Route path={"/insumos"} component={Insumos} />
      <Route path={"/mesas"} component={Mesas} />
      <Route path={"/pdv"} component={PDV} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
