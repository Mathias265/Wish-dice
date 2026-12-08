import { BrowserRouter, Routes, Route } from "react-router";
import Home from "@/pages/Home";
import Roll from "@/pages/Roll";
import { Toaster } from "@/components/ui/sonner";
import Result from "./pages/result";
import { Analytics } from "@vercel/analytics/react";

import Wishes from "./pages/wishes";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roll" element={<Roll />} />
        <Route path="/result" element={<Result />} />

        <Route path="/wishes" element={<Wishes />} />
      </Routes>
      <Toaster position="top-center" />
      <Analytics />
    </BrowserRouter>
  );
}
