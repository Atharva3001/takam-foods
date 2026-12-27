import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useRef, useState } from "react";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import WhatWeHave from "./pages/WhatWeHave";
import ProductDetail from "./pages/ProductDetail";
import ProductPage from "./pages/ProductPage";
import OrderDashboard from "./pages/OrderDashboard";
import ProductionTimetable from "./pages/ProductionTimetable";
import EnquiryDashboard from "./pages/EnquiryDashboard";
import DashboardAuth from "./pages/DashboardAuth";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); }, [location]);
  return null;
}

function KitchenPageTransition() {
  const [location] = useLocation();
  const [visible, setVisible] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1050);
    return () => window.clearTimeout(timer);
  }, [location]);

  if (!visible) return null;
  return (
    <div className="kitchen-transition" role="status" aria-live="polite">
      <div className="kitchen-cooker" aria-hidden="true">
        <span className="cooker-steam steam-one" />
        <span className="cooker-steam steam-two" />
        <span className="cooker-steam steam-three" />
        <span className="cooker-lid" />
        <span className="cooker-handle" />
        <span className="cooker-body"><span>टाकम</span></span>
        <span className="cooker-base" />
        <span className="cooker-flame">✦</span>
      </div>
      <p className="kitchen-transition-copy">चविष्ट काहीतरी तयार होतंय...</p>
      <span className="kitchen-transition-dots">● ● ●</span>
    </div>
  );
}

function Router() {
  return (
    <>
      <KitchenPageTransition />
      <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/what-we-have"} component={WhatWeHave} />
      <Route path={"/product/:slug"} component={ProductPage} />
      <Route path={"/products/:slug"} component={ProductDetail} />
      <Route path={"/dashboard"}>{() => <DashboardAuth><OrderDashboard /></DashboardAuth>}</Route>
      <Route path={"/dashboard/production"}>{() => <DashboardAuth><ProductionTimetable /></DashboardAuth>}</Route>
      <Route path={"/dashboard/enquiries"}>{() => <DashboardAuth><EnquiryDashboard /></DashboardAuth>}</Route>
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><ScrollToTop /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
