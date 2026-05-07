"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

import UniversityCard from "@/components/UniversityCard";
import CourseCard from "@/components/CourseCard";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function UniversitiesPage() {
  const { universities } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUniversities = universities.filter((uni) =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-32 pb-24 bg-background text-foreground min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20"
          >
            <span className="text-xs font-black uppercase tracking-widest">{universities.length} Institutions Found</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-secondary mb-8 tracking-tighter"
          >
            Explore <span className="text-gradient">Universities</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-secondary/60 text-lg md:text-xl font-medium"
          >
            Find the perfect institution for your academic journey in Albania.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mb-20"
        >
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary/30 group-focus-within:text-primary transition-colors" size={24} />
            <input
              type="text"
              placeholder="Search by name or location..."
              className="w-full pl-16 pr-6 py-6 rounded-[2rem] bg-card border border-card-border shadow-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-lg font-bold text-secondary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredUniversities.length > 0 ? (
            filteredUniversities.map((uni, index) => (
              <UniversityCard key={uni.id} university={uni} index={index} />
            ))
          ) : (
            <div className="col-span-full text-center py-32 bg-card rounded-[3rem] border border-card-border shadow-xl">
              <div className="bg-background w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 border border-card-border shadow-inner text-secondary/20">
                <Search size={40} />
              </div>
              <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">
                {universities.length === 0 ? "No Universities Added" : "No Results Found"}
              </h3>
              <p className="text-secondary/50 text-lg font-medium max-w-md mx-auto">
                {universities.length === 0 
                  ? "Start by adding your first university in the Admin Panel." 
                  : "We couldn't find any universities matching your search criteria."}
              </p>
            </div>
          )}
        </div>
        {filteredUniversities.length > 0 && (
          <div className="flex justify-center items-center gap-2">
            <button className="w-12 h-12 rounded-xl border border-slate-200 flex items-center justify-center text-secondary font-bold hover:bg-white transition-colors disabled:opacity-50" disabled>1</button>
            <button className="w-12 h-12 rounded-xl border border-transparent flex items-center justify-center text-secondary/60 font-bold hover:bg-white transition-colors">2</button>
            <button className="w-12 h-12 rounded-xl border border-transparent flex items-center justify-center text-secondary/60 font-bold hover:bg-white transition-colors">3</button>
          </div>
        )}
      </div>
    </div>
  );
}
