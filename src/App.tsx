import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/layout/Navigation";
import Landing from "./pages/Landing";
import StudentDashboard from "./pages/StudentDashboard";
import AIMentor from "./pages/AIMentor";
import IndustryPanel from "./pages/IndustryPanel";
import FacultyPanel from "./pages/FacultyPanel";
import SmartLogbook from "./pages/SmartLogbook";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/student" element={
            <>
              <Navigation />
              <StudentDashboard />
            </>
          } />
          <Route path="/mentor" element={
            <>
              <Navigation />
              <AIMentor />
            </>
          } />
          <Route path="/industry" element={
            <>
              <Navigation />
              <IndustryPanel />
            </>
          } />
          <Route path="/faculty" element={
            <>
              <Navigation />
              <FacultyPanel />
            </>
          } />
          <Route path="/logbook" element={
            <>
              <Navigation />
              <SmartLogbook />
            </>
          } />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
