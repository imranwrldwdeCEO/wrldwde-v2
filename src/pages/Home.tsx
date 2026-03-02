import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { 
  Camera, Cpu, ShoppingBag, Hash, Sticker, 
  Megaphone, ArrowRight, Globe, Zap, 
  ChevronDown, MessageCircle, Linkedin, Mail 
} from "lucide-react";

const services = [
  { id: "cinematography", title: "Video", desc: "Professional visual stories.", icon: Camera, color: "bg-blue-600" },
  { id: "tech-products", title: "Tech & AI", desc: "Premium digital tools.", icon: Cpu, color: "bg-neutral-900" },
  { id: "marketplace", title: "Marketplace", desc: "Global commerce hub.", icon: ShoppingBag, color: "bg-emerald-600" },
];

export const Home = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      {/* HERO: The Global Vision */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-neutral-900 leading-[0.8] mb-8">
            Think Global. <br />
            <span className="text-blue-600">Build Limitless.</span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-500 max-w-2xl mx-auto font-medium mb-12">
            The elite ecosystem for creators in Ghana and beyond. 
            Powered by WRLDWDE Inc.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              to="/services" 
              className="px-10 py-5 bg-blue-600 text-white rounded-full font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center gap-3 shadow-xl shadow-blue-600/20"
            >
              Start Building <ArrowRight size={20} />
            </Link>

            <div className="relative" ref={contactRef}>
              <button 
                onClick={() => setIsContactOpen(!isContactOpen)}
                className="px-10 py-5 bg-neutral-100 text-neutral-900 rounded-full font-black uppercase tracking-widest hover:bg-neutral-200 transition-all flex items-center gap-3"
              >
                Connect <ChevronDown size={20} className={isContactOpen ? "rotate-180" : ""} />
              </button>

              <AnimatePresence>
                {isContactOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-48 bg-white border border-neutral-100 rounded-[2rem] shadow-2xl p-4 z-50"
                  >
                    <a href="mailto:hello@wrldwde.inc" className="flex items-center gap-3 p-3 hover:bg-blue-50 rounded-xl transition-colors font-bold text-sm">
                      <Mail size={18} className="text-blue-600" /> Email
                    </a>
                    <a href="https://wa.me/233555123456" className="flex items-center gap-3 p-3 hover:bg-emerald-50 rounded-xl transition-colors font-bold text-sm">
                      <MessageCircle size={18} className="text-emerald-600" /> WhatsApp
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STRATEGY: Science Meets Business */}
      <section className="py-24 px-6 bg-neutral-900 text-white overflow-hidden rounded-[4rem] mx-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-blue-400 font-bold uppercase tracking-[0.3em] text-sm mb-6">The Founder's Logic</h2>
            <h3 className="text-5xl font-black tracking-tight mb-8">
              Applying Physics to <br/>Global Scale.
            </h3>
            <p className="text-xl text-neutral-400 leading-relaxed mb-8">
              We bridge the gap between local talent and global markets through data-driven systems.
            </p>
            <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10">
              <p className="text-blue-400 font-black mb-2 uppercase tracking-widest">The Mission</p>
              <p className="text-lg text-neutral-200 font-medium italic">"Connect creativity, technology, and commerce into one global ecosystem."</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="h-64 bg-blue-600 rounded-[3rem] flex items-center justify-center rotate-3"><Zap size={60}/></div>
            <div className="h-64 bg-neutral-800 rounded-[3rem] flex items-center justify-center -rotate-3"><Globe size={60}/></div>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-black text-center mb-16 tracking-tight">Core Solutions</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`} className="group p-10 bg-neutral-50 rounded-[3rem] hover:bg-blue-600 transition-all duration-500 border border-neutral-100">
              <div className={`w-14 h-14 ${s.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl`}><s.icon size={28}/></div>
              <h4 className="text-2xl font-black group-hover:text-white transition-colors mb-2">{s.title}</h4>
              <p className="text-neutral-500 group-hover:text-blue-100 transition-colors font-medium">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};