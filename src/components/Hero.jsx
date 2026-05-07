"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, GraduationCap, Globe, BookOpen } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mesh pt-20">
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob opacity-50 dark:opacity-20" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000 opacity-50 dark:opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50/50 dark:bg-blue-900/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-8 border border-primary/20"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-bold text-secondary tracking-widest uppercase">Admission Open for 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-secondary mb-8 leading-[0.9] tracking-tighter"
        >
          Study in <span className="text-gradient">Albania</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl text-secondary/60 max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
        >
          Experience world-class education in a Mediterranean paradise. Join thousands of international students discovering excellence in Albania's premier universities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="/universities"
            className="group bg-primary text-white px-10 py-5 rounded-[2rem] font-bold shadow-2xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center text-lg"
          >
            Explore Universities
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </Link>
          <Link
            href="/courses"
            className="bg-card text-secondary border border-card-border px-10 py-5 rounded-[2rem] font-bold hover:bg-secondary/5 hover:border-secondary/20 transition-all duration-300 w-full sm:w-auto text-center text-lg shadow-xl"
          >
            View Courses
          </Link>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [12, 15, 12] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="hidden xl:block absolute top-10 left-10 glass p-5 rounded-[2.5rem] shadow-2xl"
        >
          <div className="bg-primary/20 p-4 rounded-[1.5rem] text-primary mb-4 shadow-inner">
            <GraduationCap size={32} />
          </div>
          <div className="text-left px-2">
            <p className="text-sm font-black text-secondary uppercase tracking-tight">Accredited</p>
            <p className="text-[10px] text-secondary/50 font-bold uppercase tracking-widest">Bologna Process</p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 20, 0], rotate: [-6, -10, -6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="hidden xl:block absolute bottom-20 right-10 glass p-5 rounded-[2.5rem] shadow-2xl"
        >
          <div className="bg-cyan-500/20 p-4 rounded-[1.5rem] text-cyan-500 mb-4 shadow-inner">
            <Globe size={32} />
          </div>
          <div className="text-left px-2">
            <p className="text-sm font-black text-secondary uppercase tracking-tight">Global</p>
            <p className="text-[10px] text-secondary/50 font-bold uppercase tracking-widest">Recognition</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
