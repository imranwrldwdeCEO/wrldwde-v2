import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, Search, ArrowRight, Zap, 
  Filter, Sparkles, Box, Laptop, 
  FileCode, Camera, ArrowLeft 
} from "lucide-react";
import { Link } from "react-router-dom";

// 1. YOUR PRODUCT DATABASE
const products = [
  { 
    id: 1, 
    name: "WRLDWDE Glossy Sticker Pack", 
    price: "₵50", 
    cat: "Merch", 
    img: "https://images.unsplash.com/photo-1629837553531-15a6b0c61ed7?q=80&w=600&auto=format&fit=crop",
    desc: "Premium quality waterproof stickers for creators."
  },
  { 
    id: 2, 
    name: "4K Cinematic LUT Pack", 
    price: "$45", 
    cat: "Digital", 
    img: "https://images.unsplash.com/photo-1492691523567-6112217cd593?q=80&w=600&auto=format&fit=crop",
    desc: "The exact color grading system I use for cinematography."
  },
  { 
    id: 3, 
    name: "High-Ticket Sales Script", 
    price: "$99", 
    cat: "Digital", 
    img: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=600&auto=format&fit=crop",
    desc: "The psychological framework for closing global clients."
  },
  { 
    id: 4, 
    name: "AI Workflow Automation", 
    price: "$150", 
    cat: "Tech", 
    img: "https://images.unsplash.com/photo-1591799264318-7e698ddb7c1d?q=80&w=600&auto=format&fit=crop",
    desc: "Custom AI tools designed for business efficiency."
  },
  { 
    id: 5, 
    name: "WRLDWDE Branding Kit", 
    price: "$120", 
    cat: "Digital", 
    img: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=600&auto=format&fit=crop",
    desc: "Complete visual identity system for new startups."
  },
  { 
    id: 6, 
    name: "Limited Edition Founder Tee", 
    price: "₵150", 
    cat: "Merch", 
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop",
    desc: "Heavyweight cotton apparel with minimal branding."
  }
];

export const Marketplace = () => {
  const [activeCat, setActiveCat] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = products.filter(p => 
    (activeCat === "All" || p.cat === activeCat) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const buyNow = (p: any) => {
    const text = `*Order from WRLDWDE Marketplace*\n\n*Product:* ${p.name}\n*Price:* ${p.price}\n*Category:* ${p.cat}\n\nI want to initialize the purchase for this item.`;
    window.open(`https://wa.me/233597239978?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
      >
        {/* HEADER SECTION */}
        <section className="mb-20">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest">
              <Zap size={14} /> WRLDWDE Ecosystem
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-neutral-900 tracking-tighter leading-[0.8]">
              The <span className="text-blue-600">Hub.</span>
            </h1>
            <p className="text-xl text-neutral-500 font-medium max-w-xl">
              From physical merch to digital intelligence. 
              Buy and deploy the best tools for your vision.
            </p>
          </motion.div>

          {/* SEARCH & FILTERS */}
          <div className="mt-16 flex flex-col md:flex-row gap-6 items-center justify-between border-y border-neutral-100 py-10">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-6 py-5 bg-neutral-50 rounded-3xl border border-transparent focus:border-blue-200 outline-none font-bold transition-all"
              />
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {["All", "Digital", "Merch", "Tech"].map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCat(c)}
                  className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    activeCat === c ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20" : "bg-neutral-50 text-neutral-400 hover:bg-neutral-100"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* MASSIVE PRODUCT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white rounded-[3.5rem] border border-neutral-100 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                    {p.cat}
                  </div>
                </div>

                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-black text-neutral-900 leading-tight">{p.name}</h3>
                    <span className="text-2xl font-black text-blue-600">{p.price}</span>
                  </div>
                  <p className="text-neutral-500 font-medium text-sm mb-10 flex-grow leading-relaxed">{p.desc}</p>
                  
                  <button 
                    onClick={() => buyNow(p)}
                    className="w-full py-5 bg-neutral-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-lg"
                  >
                    Purchase Now <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* FOOTER NAV */}
        <div className="mt-32 pt-12 border-t border-neutral-100 flex justify-center">
           <Link to="/" className="inline-flex items-center gap-4 text-neutral-400 font-black uppercase tracking-widest text-xs hover:text-blue-600 transition-all">
              <ArrowLeft size={18} /> Terminal Home
           </Link>
        </div>
      </motion.div>
    </div>
  );
};