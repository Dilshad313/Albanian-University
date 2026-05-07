"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Globe, Share2, MessageCircle, Info } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-secondary pt-24 pb-12 border-t border-card-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="bg-primary p-2.5 rounded-2xl text-white shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-300">
                <GraduationCap size={28} />
              </div>
              <span className="text-2xl font-black tracking-tighter">
                Albanian <span className="text-primary">University</span>
              </span>
            </Link>
            <p className="text-secondary/50 leading-relaxed font-medium">
              Empowering students with world-class education in the heart of the Balkans. Discover your potential with Albania's leading institutions.
            </p>
            <div className="flex gap-4">
              {[Globe, Share2, MessageCircle, Info].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-secondary/5 p-3 rounded-2xl hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">Quick Links</h3>
            <ul className="space-y-5">
              {["Home", "Universities", "Courses", "About", "Admin"].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                    className="text-secondary/60 hover:text-primary transition-colors duration-200 font-bold flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl text-primary shrink-0">
                  <MapPin size={20} />
                </div>
                <span className="text-secondary/60 font-bold leading-tight">Bulevardi Dëshmorët e Kombit, Tirana, Albania</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl text-primary shrink-0">
                  <Phone size={20} />
                </div>
                <span className="text-secondary/60 font-bold">+355 4 222 2222</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl text-primary shrink-0">
                  <Mail size={20} />
                </div>
                <span className="text-secondary/60 font-bold">info@albanianuniversity.al</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-primary">Newsletter</h3>
            <p className="text-secondary/50 mb-6 font-bold">Subscribe to get the latest news and updates.</p>
            <form className="space-y-3">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/30 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-secondary/5 border border-transparent rounded-[1.5rem] pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary focus:bg-card focus:border-primary outline-none text-secondary font-bold transition-all"
                />
              </div>
              <button className="w-full bg-primary hover:bg-blue-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl shadow-primary/20 transition-all active:scale-95">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-card-border pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-secondary/30 text-sm font-bold">© {currentYear} Albanian University. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="text-secondary/30 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-secondary/30 hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
