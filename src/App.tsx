import { Marketplace } from './pages/Marketplace';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion"; // Changed to 'framer-motion' for stability
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { SignIn } from "./pages/SignIn";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { useEffect } from "react";

// Standard Scroll Reset
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/marketplace" element={<Marketplace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      
      {/* Elite WRLDWDE Footer */}
      <footer className="py-20 px-6 border-t border-neutral-100 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-2 text-center md:text-left">
              <p className="text-2xl font-black tracking-tighter text-neutral-900">WRLDWDE<span className="text-blue-600">.</span></p>
              <p className="text-neutral-400 text-xs font-bold uppercase tracking-[0.2em]">
                © 2026 WRLDWDE Inc. • Accra / Global
              </p>
            </div>
            
            <div className="flex gap-8 text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em]">
              <a href="https://instagram.com/imran.wrldwde" target="_blank" className="hover:text-blue-600 transition-colors">Instagram</a>
              <a href="https://linkedin.com/in/imran-daifuru" target="_blank" className="hover:text-blue-600 transition-colors">LinkedIn</a>
              <a href="https://www.snapchat.com/add/imran.wrldwde" target="_blank" className="hover:text-blue-600 transition-colors">Snapchat</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}