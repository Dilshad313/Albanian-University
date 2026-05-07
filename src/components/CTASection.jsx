"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] bg-secondary p-12 md:p-20 text-center"
        >
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-[100px]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Start Your Educational <span className="text-primary">Journey</span> Today
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Join our community of international students and shape your future in Albania. Expert guidance and quality education await you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/universities"
                className="group bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Apply Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="group bg-slate-800 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-700 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Contact Us
                <Send size={20} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
