import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Pages
import Index from "./pages/Index"; // Home page
import Blog from "./pages/Blog"; // Blog page
import NotFound from "./pages/NotFound"; // 404 page

const App = () => {
  return (
    <BrowserRouter>
      <TooltipProvider>
        <Toaster />
        <Routes>
          <Route path="/" element={<Index />} />  {/* Home Page */}
          <Route path="/blog" element={<Blog />} />  {/* Blog Page */}
          <Route path="*" element={<NotFound />} />  {/* Catch-all for 404 */}
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  );
};

export default App;
