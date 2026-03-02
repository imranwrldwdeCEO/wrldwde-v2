import React, { useState } from 'react';
import { motion } from "motion/react";
import { LogIn, Mail, Lock, ArrowRight, Github, Chrome } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

// 1. Import Firebase tools directly
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

// 2. Paste your Config directly here
const firebaseConfig = {
  apiKey: "AIzaSyCU9PQSEYeuINoVe3fRJG4scrOcToc8nuE",
  authDomain: "wrldwde-inc.firebaseapp.com",
  projectId: "wrldwde-inc",
  storageBucket: "wrldwde-inc.firebasestorage.app",
  messagingSenderId: "546598167169",
  appId: "1:546598167169:web:257549db188bf68e532380",
  measurementId: "G-ZJEM816XQY"
};

// 3. Initialize it inside this file
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill in all fields");
    
    setLoading(true);
    try {
      // Try to Login first
      await signInWithEmailAndPassword(auth, email, password);
      alert("Welcome back to WRLDWDE Inc.!");
      navigate('/'); 
    } catch (error: any) {
      // If user doesn't exist, create the account automatically
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          alert("WRLDWDE Inc. Account Created successfully!");
          navigate('/');
        } catch (createError: any) {
          alert(createError.message);
        }
      } else {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-neutral-50"
    >
      <div className="w-full max-w-md glass rounded-[3rem] p-8 md:p-12 shadow-2xl border-white/40 bg-white/80">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20">
            <LogIn className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-neutral-500">Sign in to your WRLDWDE account</p>
        </div>

        <form className="space-y-6" onSubmit={handleAuth}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-4">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-12 pr-6 py-4 bg-white/50 border border-neutral-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest ml-4">Password</label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-6 py-4 bg-white/50 border border-neutral-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <motion.button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 group disabled:opacity-70"
          >
            {loading ? "Authenticating..." : "Sign In"}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <p className="text-center mt-10 text-sm text-neutral-500">
          Don't have an account?{" "}
          <Link to="/contact" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">Contact us</Link>
        </p>
      </div>
    </motion.div>
  );
};