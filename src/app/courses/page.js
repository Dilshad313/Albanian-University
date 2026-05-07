"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

import CourseCard from "@/components/CourseCard";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function CoursesPage() {
  const { courses } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(courses.map((c) => c.category))];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        course.universityName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-24 bg-background text-foreground min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20"
          >
            <span className="text-xs font-black uppercase tracking-widest">{courses.length} Programs Found</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-secondary mb-8 tracking-tighter"
          >
            Explore <span className="text-gradient">Programs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-secondary/60 text-lg md:text-xl font-medium"
          >
            Discover top-tier academic courses tailored for your success.
          </motion.p>
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-5xl mx-auto mb-20 space-y-8"
        >
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-secondary/30 group-focus-within:text-primary transition-colors" size={24} />
            <input
              type="text"
              placeholder="Search by course name or university..."
              className="w-full pl-16 pr-6 py-6 rounded-[2rem] bg-card border border-card-border shadow-xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-lg font-bold text-secondary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-2xl font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                    : "bg-card border border-card-border text-secondary hover:bg-secondary/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))
          ) : (
            <div className="col-span-full text-center py-32 bg-card rounded-[3rem] border border-card-border shadow-xl">
              <div className="bg-background w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 border border-card-border shadow-inner text-secondary/20">
                <Search size={40} />
              </div>
              <h3 className="text-3xl font-black text-secondary mb-4 tracking-tight">
                {courses.length === 0 ? "No Programs Added" : "No Programs Found"}
              </h3>
              <p className="text-secondary/50 text-lg font-medium max-w-md mx-auto">
                {courses.length === 0 
                  ? "Start by adding your first academic course in the Admin Panel." 
                  : "We couldn't find any courses matching your current search or category selection."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
