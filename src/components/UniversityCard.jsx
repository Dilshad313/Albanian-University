"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Star, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function UniversityCard({ university, index }) {
  const [imageError, setImageError] = React.useState(false);
  const fallbackImage = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-[2.5rem] overflow-hidden border border-card-border shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden m-3 rounded-[2rem]">
        <img
          src={imageError ? fallbackImage : university.image}
          alt={university.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-white">Top Rated</span>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/90">
          <MapPin size={16} className="text-primary" />
          <span className="text-sm font-semibold">{university.location}</span>
        </div>
      </div>

      <div className="p-8 pt-4 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors line-clamp-1">
          {university.name}
        </h3>
        <p className="text-secondary/60 text-sm leading-relaxed mb-6 line-clamp-3 font-medium">
          {university.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-card-border">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-xl text-primary">
              <GraduationCap size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-secondary/40 uppercase tracking-wider font-bold">Students</span>
              <span className="text-sm font-bold text-secondary">{university.students}</span>
            </div>
          </div>
          <Link
            href={`/universities`}
            className="bg-secondary/5 hover:bg-primary hover:text-white p-3 rounded-2xl transition-all duration-300 group/btn"
          >
            <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
