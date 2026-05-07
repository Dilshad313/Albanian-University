"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { universities as initialUniversities, courses as initialCourses } from "@/data/data";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [universities, setUniversities] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("universities");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [courses, setCourses] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("courses");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [notifications, setNotifications] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("notifications");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("universities", JSON.stringify(universities));
  }, [universities]);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return next;
    });
  };

  const addUniversity = (uni) => {
    const newUni = { ...uni, id: Date.now() };
    setUniversities((prev) => [newUni, ...prev]);
    addNotification({
      id: Date.now(),
      title: "New University Added",
      description: `${uni.name} has been added to the platform.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "university"
    });
  };

  const updateUniversity = (id, updatedUni) => {
    setUniversities((prev) => prev.map((u) => (u.id === id ? { ...u, ...updatedUni } : u)));
    addNotification({
      id: Date.now(),
      title: "University Updated",
      description: `${updatedUni.name} has been updated.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "university"
    });
  };

  const deleteUniversity = (id) => {
    setUniversities((prev) => prev.filter((u) => u.id !== id));
    setCourses((prev) => prev.filter((c) => c.universityId !== id));
  };

  const addCourse = (course) => {
    const university = universities.find(u => u.id === parseInt(course.universityId));
    const newCourse = { 
      ...course, 
      id: Date.now(),
      universityName: university ? university.name : "Unknown University",
      universityId: parseInt(course.universityId)
    };
    setCourses((prev) => [newCourse, ...prev]);
    addNotification({
      id: Date.now(),
      title: "New Course Added",
      description: `${course.name} has been added to ${newCourse.universityName}.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "course"
    });
  };

  const updateCourse = (id, updatedCourse) => {
    const university = universities.find(u => u.id === parseInt(updatedCourse.universityId));
    setCourses((prev) => prev.map((c) => (c.id === id ? { 
      ...c, 
      ...updatedCourse,
      universityName: university ? university.name : c.universityName,
      universityId: parseInt(updatedCourse.universityId)
    } : c)));
    addNotification({
      id: Date.now(),
      title: "Course Updated",
      description: `${updatedCourse.name} has been updated.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "course"
    });
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const addNotification = (notif) => {
    setNotifications((prev) => [notif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{ 
      universities, 
      courses, 
      notifications, 
      isDarkMode,
      toggleTheme,
      addUniversity, 
      updateUniversity,
      deleteUniversity, 
      addCourse, 
      updateCourse,
      deleteCourse,
      clearNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
