import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import AlumniDirectory from "./pages/AlumniDirectory";
import AlumniProfile from "./pages/AlumniProfile";
import BookSession from "./pages/BookSession";
import BecomeMentor from "./pages/BecomeMentor";
import Scholarships from "./pages/Scholarships";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/alumni" element={<AlumniDirectory />} />
              <Route path="/alumni/:id" element={<AlumniProfile />} />
              <Route path="/alumni/:id/book" element={<BookSession />} />
              <Route path="/mentor" element={<BecomeMentor />} />
              <Route path="/scholarships" element={<Scholarships />} />
              <Route path="/about" element={<About />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
