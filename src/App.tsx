import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DigitalMarketing from "./pages/services/DigitalMarketing";
import Design from "./pages/services/Design";
import Development from "./pages/services/Development";
import Production from "./pages/services/Production";
import SEOOptimization from "./pages/services/digital-marketing/SEOOptimization";
import BrandIdentity from "./pages/services/design/BrandIdentity";
import WebsiteDevelopment from "./pages/services/development/WebsiteDevelopment";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Service Category Pages */}
          <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/design" element={<Design />} />
          <Route path="/services/development" element={<Development />} />
          <Route path="/services/production" element={<Production />} />
          
          {/* Individual Service Pages */}
          <Route path="/services/digital-marketing/seo-optimization" element={<SEOOptimization />} />
          <Route path="/services/design/brand-identity" element={<BrandIdentity />} />
          <Route path="/services/development/website-development" element={<WebsiteDevelopment />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
