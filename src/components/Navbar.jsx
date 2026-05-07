"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/context/AppContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Universities", href: "/universities" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
  { name: "Admin", href: "/admin" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { isDarkMode, toggleTheme } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl text-white group-hover:rotate-[360deg] transition-transform duration-700 shadow-lg shadow-primary/20">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-secondary">
            Albanian <span className="text-primary">University</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 lg:gap-4 bg-white/10 dark:bg-white/5 backdrop-blur-md px-2 py-1.5 rounded-2xl border border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "relative text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300",
                pathname === link.href 
                  ? "text-primary bg-white dark:bg-slate-800 shadow-sm" 
                  : "text-secondary/60 hover:text-secondary hover:bg-secondary/5"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="w-[1px] h-6 bg-secondary/10 mx-2" />
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl text-secondary hover:bg-secondary/5 transition-colors group"
          >
            {isDarkMode ? <Sun size={20} className="group-hover:rotate-90 transition-transform duration-500" /> : <Moon size={20} className="group-hover:-rotate-12 transition-transform duration-500" />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-secondary/5 text-secondary hover:bg-secondary/10 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="p-2.5 rounded-xl text-secondary hover:bg-secondary/5 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium py-2",
                    pathname === link.href ? "text-primary border-l-4 border-primary pl-4" : "text-secondary/70 pl-4"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/universities"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-white text-center py-3 rounded-xl font-medium mt-2"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
