import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ClickSparkles } from "@/components/ClickSparkles";
import AppLayout from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import BmiPage from "./pages/BmiPage";
import DietPage from "./pages/DietPage";
import WorkoutPage from "./pages/WorkoutPage";
import ChatPage from "./pages/ChatPage";
import TrackerPage from "./pages/TrackerPage";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ClickSparkles />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bmi" element={<BmiPage />} />
            <Route path="/diet" element={<DietPage />} />
            <Route path="/workout" element={<WorkoutPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/tracker" element={<TrackerPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
