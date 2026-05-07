"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Globe2, Landmark, Users2, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20 bg-background text-foreground transition-colors duration-300">
      {/* About Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6 border border-primary/20">
                <Landmark size={18} />
                About Albania Education
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 leading-tight tracking-tighter">
                Developing Future Leaders in <span className="text-gradient">Albania</span>
              </h1>
              <p className="text-secondary/60 text-lg mb-8 leading-relaxed font-medium">
                Albania has transformed into a vibrant educational hub in South-Eastern Europe. Our universities combine rich historical traditions with modern, innovative approaches to learning, providing students with a unique competitive edge in the global market.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "European Standards",
                  "Affordable Living",
                  "Safe Environment",
                  "Global Networking"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-secondary/80 font-bold">
                    <CheckCircle2 size={20} className="text-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
                alt="Students"
                className="rounded-[2.5rem] shadow-2xl relative z-10 border border-card-border"
              />
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                    <Users2 size={32} />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-secondary tracking-tighter">5,000+</p>
                    <p className="text-sm font-bold text-secondary/40 uppercase tracking-widest">International Students</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Transparency", desc: "Real, verified information about every institution.", icon: Globe2 },
              { title: "Accessibility", desc: "A user-friendly experience for students worldwide.", icon: Globe2 },
              { title: "Excellence", desc: "Highlighting only the best academic programs.", icon: Award }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-10 rounded-[2.5rem] border border-card-border shadow-sm hover:shadow-xl transition-all"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 tracking-tight">{item.title}</h3>
                <p className="text-secondary/60 font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline/History Section */}
      <section className="py-24 bg-card border-y border-card-border transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-secondary mb-6 tracking-tighter">Our Journey</h2>
            <p className="text-secondary/60 text-lg font-medium">Evolution of higher education excellence in Albania.</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { year: "2010", title: "Bologna Process Integration", desc: "Albanian universities fully aligned with European higher education standards." },
              { year: "2015", title: "Global Partnerships", desc: "Established collaboration with 100+ international universities for student exchange." },
              { year: "2020", title: "Digital Transformation", desc: "Implemented state-of-the-art digital learning platforms across all major institutions." },
              { year: "2023", title: "Top 500 Recognition", desc: "Leading Albanian universities entered regional top 500 rankings." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 items-start group"
              >
                <div className="text-3xl font-black text-primary shrink-0 w-24 tracking-tighter group-hover:scale-110 transition-transform">{item.year}</div>
                <div className="bg-background p-8 rounded-[2rem] shadow-sm flex-grow border border-card-border group-hover:shadow-xl group-hover:border-primary/20 transition-all">
                  <h4 className="text-xl font-bold text-secondary mb-2 tracking-tight">{item.title}</h4>
                  <p className="text-secondary/60 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
