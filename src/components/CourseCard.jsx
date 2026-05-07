"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, BookOpen, GraduationCap, ArrowUpRight } from "lucide-react";

export default function CourseCard({ course, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card p-6 rounded-[2rem] border border-card-border shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden h-full flex flex-col"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[4rem] -mr-12 -mt-12 group-hover:scale-110 transition-transform duration-500" />
      
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider mb-4 border border-primary/10">
          <BookOpen size={12} />
          {course.category}
        </div>
        
        <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
          {course.name}
        </h3>
        
        <div className="flex items-center gap-2 text-secondary/50 text-sm mb-6 font-medium">
          <div className="bg-secondary/5 p-1.5 rounded-lg">
            <GraduationCap size={14} className="text-primary" />
          </div>
          <span className="line-clamp-1">{course.universityName}</span>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between relative z-10 pt-4 border-t border-card-border">
        <div className="flex items-center gap-2 text-secondary/60">
          <Clock size={16} className="text-primary" />
          <span className="text-sm font-bold tracking-tight">{course.duration}</span>
        </div>
        <button className="bg-secondary/5 p-2.5 rounded-xl text-secondary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
          <ArrowUpRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}
