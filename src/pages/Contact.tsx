import React from 'react';
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Instagram, Linkedin, Ghost } from "lucide-react";

export const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-white"
    >
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* Left Side: Branding & Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h1 className="text-7xl md:text-9xl font-black text-neutral-900 tracking-tighter leading-[0.8]">
              Let’s <br/><span className="text-blue-600">Talk.</span>
            </h1>
            <p className="text-xl text-neutral-500 font-medium max-w-md leading-relaxed">
              Based in Accra, building for the world. Reach out to initialize the system.
            </p>
          </div>

          <div className="grid gap-4">
            {/* Email */}
            <a href="mailto:imranadaifuru@gmail.com" className="p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center gap-6 group hover:border-blue-200 transition-all">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Mail size={20} />
              </div>
              <p className="text-lg font-bold text-neutral-900">imranadaifuru@gmail.com</p>
            </a>

            {/* WhatsApp/Call */}
            <a href="https://wa.me/233597239978" target="_blank" rel="noreferrer" className="p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center gap-6 group hover:border-emerald-200 transition-all">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <MessageCircle size={20} />
              </div>
              <p className="text-lg font-bold text-neutral-900">+233 597 239 978</p>
            </a>

            {/* Socials Row */}
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/imran-daifuru" target="_blank" rel="noreferrer" className="flex-1 p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center justify-center gap-3 hover:bg-blue-600 hover:text-white transition-all font-bold">
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href="https://instagram.com/imran.wrldwde" target="_blank" rel="noreferrer" className="flex-1 p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center justify-center gap-3 hover:bg-pink-600 hover:text-white transition-all font-bold">
                <Instagram size={20} /> Instagram
              </a>
            </div>
            
            <a href="https://www.snapchat.com/add/imran.wrldwde" target="_blank" rel="noreferrer" className="p-6 bg-neutral-50 rounded-[2rem] border border-neutral-100 flex items-center justify-center gap-3 hover:bg-yellow-400 hover:text-black transition-all font-bold">
              <Ghost size={20} /> Snapchat: imran.wrldwde
            </a>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="p-10 bg-neutral-900 rounded-[4rem] text-white shadow-2xl relative overflow-hidden"
        >
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 ml-4">Full Name</label>
              <input type="text" placeholder="Your Name" className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-white placeholder:text-neutral-700" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 ml-4">Email</label>
              <input type="email" placeholder="Email" className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-white placeholder:text-neutral-700" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 ml-4">Message</label>
              <textarea rows={4} placeholder="What are we building?" className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-white placeholder:text-neutral-700 resize-none"></textarea>
            </div>
            <button className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center gap-3 group">
              Send Message <Send size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none" />
        </motion.div>
      </div>
    </motion.div>
  );
};