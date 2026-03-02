import React from 'react';
import { motion } from "framer-motion";
import { Globe, Award, Binary, Rocket, ArrowUpRight, Zap, Target } from "lucide-react";

export const About = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: Visual Identity (Sticky) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <div className="relative group">
              {/* Outer Glow Effect */}
              <div className="absolute -inset-4 bg-blue-100/50 rounded-[4rem] blur-3xl group-hover:bg-blue-200/50 transition-all duration-700 opacity-0 group-hover:opacity-100" />
              
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-[12px] border-white ring-1 ring-neutral-100">
                <img 
                  src="/imran.jpeg" 
                  alt="Daifuru Imran" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100"
                />
              </div>

              {/* Founder Tag */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-8 -right-8 bg-neutral-900 text-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-white"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-blue-400 font-bold mb-1">Founder & CEO</p>
                <p className="text-2xl font-black leading-tight">WRLDWDE <br/>Inc.</p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Content Narrative */}
          <div className="lg:col-span-7 space-y-16">
            <section className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest"
              >
                <Zap size={14} /> The Visionary Profile
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-black text-neutral-900 leading-[0.9] tracking-tighter">
                Daifuru <br/><span className="text-blue-600">Imran.</span>
              </h1>
              
              <div className="flex gap-4 text-sm font-bold text-neutral-400 uppercase tracking-widest pt-4">
                <span>BSc Physics, KNUST</span>
                <span className="text-blue-600">•</span>
                <span>Award-Winning Marketer</span>
              </div>
            </section>

            <section className="prose prose-xl prose-neutral max-w-none space-y-8">
              <p className="text-2xl text-neutral-600 leading-relaxed font-medium">
                Studying physics trained my mind to think in systems—to break down complex problems, understand structure, and build solutions from the ground up.
              </p>
              
              <p className="text-lg text-neutral-500 leading-relaxed italic border-l-4 border-blue-600 pl-8 py-2">
                "The vision is simple: connect creativity, technology, marketing, and commerce into one ecosystem that isn’t limited by location."
              </p>

              <p className="text-lg text-neutral-600 leading-relaxed">
                It started as an idea bigger than my campus surroundings. Something that goes beyond Accra, Kumasi, beyond Ghana, and speaks globally. WRLDWDE isn’t just a project. It’s a long-term system designed to evolve, scale, and compete anywhere in the world.
              </p>
            </section>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 hover:bg-white hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Award size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Market Authority</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">2024 Award Winning Digital Marketer. Bridging high-ticket strategy with commerce.</p>
              </div>

              <div className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 hover:bg-white hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Binary size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Systems Logic</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">Applying Quantum principles to scale digital infrastructure globally.</p>
              </div>
            </div>

            {/* Final CTA */}
            <motion.div 
              whileHover={{ x: 10 }}
              className="pt-12"
            >
              <a href="#contact" className="inline-flex items-center gap-4 text-xl font-black group">
                <span className="border-b-4 border-blue-600 pb-1">Let's build the future</span>
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight />
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};