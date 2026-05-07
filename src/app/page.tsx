"use client";

import React from "react";
import Hero from "@/components/Hero";
import UniversityCard from "@/components/UniversityCard";
import CourseCard from "@/components/CourseCard";
import { useAppContext } from "@/context/AppContext";
import { features } from "@/data/data";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { universities, courses } = useAppContext();

  const getIcon = (name: string) => {
    return (LucideIcons as any)[name] || LucideIcons.HelpCircle;
  };

  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      <Hero />

      {/* Why Study in Albania Section */}
      <section className="py-24 bg-card border-y border-card-border transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6 tracking-tighter">Why Study in Albania?</h2>
            <p className="text-secondary/60 text-lg font-medium">
              Albania offers a unique blend of high-quality education, rich culture, and an affordable Mediterranean lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature: any, i: number) => {
              const Icon = getIcon(feature.icon);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card p-10 rounded-[2.5rem] border border-card-border hover:border-primary/30 transition-all duration-300 group shadow-sm hover:shadow-xl"
                >
                  <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform shadow-lg shadow-primary/5">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-4 tracking-tight">{feature.title}</h3>
                  <p className="text-secondary/60 leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Universities Section */}
      <section className="py-24 bg-background transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6 tracking-tighter">Top Universities</h2>
              <p className="text-secondary/60 text-lg font-medium">
                Choose from Albania's most prestigious institutions, recognized for academic excellence.
              </p>
            </div>
            <Link
              href="/universities"
              className="bg-card border border-card-border px-8 py-4 rounded-2xl font-bold text-secondary hover:bg-secondary/5 transition-all flex items-center gap-2 group shadow-sm"
            >
              View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {universities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {universities.slice(0, 3).map((uni: any, index: number) => (
                <UniversityCard key={uni.id} university={uni} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-[2rem] border border-card-border">
              <p className="text-secondary/40 font-bold uppercase tracking-widest text-sm">No Universities added yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-card border-y border-card-border relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-mesh opacity-30" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Universities", count: universities.length, iconName: "Building2" },
              { label: "Courses", count: courses.length, iconName: "BookOpen" },
              { label: "Students", count: "15k+", iconName: "Users" },
              { label: "Countries", count: "40+", iconName: "Globe" },
            ].map((stat: any, i: number) => {
              const Icon = getIcon(stat.iconName);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center group"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 transition-transform shadow-lg shadow-primary/5">
                    <Icon size={32} />
                  </div>
                  <div className="text-4xl md:text-5xl font-black text-secondary mb-2 tracking-tighter">
                    {stat.count}
                  </div>
                  <div className="text-sm font-bold text-secondary/40 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-24 bg-background transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6 tracking-tighter">Popular Courses</h2>
              <p className="text-secondary/60 text-lg font-medium">
                Explore a wide range of programs designed to prepare you for the global job market.
              </p>
            </div>
            <Link
              href="/courses"
              className="bg-card border border-card-border px-8 py-4 rounded-2xl font-bold text-secondary hover:bg-secondary/5 transition-all flex items-center gap-2 group shadow-sm"
            >
              View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.slice(0, 6).map((course: any, index: number) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-[2rem] border border-card-border">
              <p className="text-secondary/40 font-bold uppercase tracking-widest text-sm">No Courses added yet</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary/20"
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -mr-64 -mt-64 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/20 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/80 text-lg md:text-xl mb-12 font-medium">
                Apply now and join a community of international students discovering the best of Albania.
              </p>
              <Link
                href="/universities"
                className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-[2rem] font-black text-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 shadow-xl shadow-black/10"
              >
                Explore Now <ArrowRight size={24} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
