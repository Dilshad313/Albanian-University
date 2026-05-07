"use client";

import React from "react";
import { motion } from "framer-motion";
import { stats } from "@/data/data";
import { CheckCircle2, Globe2, Landmark, Users2, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20 bg-white">
      {/* About Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Landmark size={18} />
                About Albania Education
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-secondary mb-6 leading-tight">
                Developing Future Leaders in <span className="text-gradient">Albania</span>
              </h1>
              <p className="text-secondary/60 text-lg mb-8 leading-relaxed">
                Albania has transformed into a vibrant educational hub in South-Eastern Europe. Our universities combine rich historical traditions with modern, innovative approaches to learning, providing students with a unique competitive edge in the global market.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "European Standards",
                  "Affordable Living",
                  "Safe Environment",
                  "Global Networking"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-secondary/80 font-medium">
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
                className="rounded-[2.5rem] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                    <Users2 size={32} />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-secondary">5,000+</p>
                    <p className="text-sm text-secondary/60">International Students</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</h3>
                <p className="text-slate-400 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-6">The Student Experience</h2>
            <p className="text-secondary/60 text-lg">
              Life in Albania is more than just studying. It's about personal growth, cultural immersion, and creating lifelong memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Vibrant Campus Life",
                desc: "Engage in clubs, sports, and events that bring students from all over the world together.",
                icon: Globe2,
                color: "bg-blue-50 text-blue-600"
              },
              {
                title: "Excellence in Research",
                desc: "Access state-of-the-art labs and participate in groundbreaking research projects.",
                icon: Award,
                color: "bg-cyan-50 text-cyan-600"
              },
              {
                title: "Global Recognition",
                desc: "Graduate with a degree that is recognized and respected by employers worldwide.",
                icon: CheckCircle2,
                color: "bg-green-50 text-green-600"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-slate-50 border border-transparent hover:border-slate-200 transition-all group"
              >
                <div className={`${feature.color} p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-4">{feature.title}</h3>
                <p className="text-secondary/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-secondary mb-16 text-center">Our Achievements</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {[
              { year: "2010", title: "Bologna Process Integration", desc: "Albanian universities fully aligned with European higher education standards." },
              { year: "2015", title: "Global Partnerships", desc: "Established collaboration with 100+ international universities for student exchange." },
              { year: "2020", title: "Digital Transformation", desc: "Implemented state-of-the-art digital learning platforms across all major institutions." },
              { year: "2023", title: "Top 500 Recognition", desc: "Leading Albanian universities entered regional top 500 rankings." }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start">
                <div className="text-2xl font-bold text-primary shrink-0 w-20">{item.year}</div>
                <div className="bg-white p-8 rounded-3xl shadow-sm flex-grow border border-slate-100">
                  <h4 className="text-xl font-bold text-secondary mb-2">{item.title}</h4>
                  <p className="text-secondary/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
