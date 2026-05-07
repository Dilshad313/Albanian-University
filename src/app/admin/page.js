"use client";

import React, { useState, useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import { 
  LayoutDashboard, 
  Building2, 
  BookOpen, 
  Plus, 
  Trash2, 
  Search, 
  BarChart3, 
  Users,
  Bell,
  Settings,
  X,
  Edit
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPage() {
  const { 
    universities, 
    courses, 
    notifications, 
    clearNotifications, 
    addUniversity, 
    updateUniversity,
    deleteUniversity, 
    addCourse, 
    updateCourse,
    deleteCourse
  } = useAppContext();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [uniForm, setUniForm] = useState({
    name: "",
    location: "",
    description: "",
    image: "",
    students: "1,000+"
  });

  const [courseForm, setCourseForm] = useState({
    name: "",
    universityId: "",
    duration: "3 Years",
    category: "Technology"
  });

  const openEditModal = (uni) => {
    setUniForm({
      name: uni.name,
      location: uni.location,
      description: uni.description,
      image: uni.image,
      students: uni.students
    });
    setEditId(uni.id);
    setIsEditing(true);
    setShowAddModal(true);
  };

  const openEditCourseModal = (course) => {
    setCourseForm({
      name: course.name,
      universityId: course.universityId.toString(),
      duration: course.duration,
      category: course.category
    });
    setEditId(course.id);
    setIsEditing(true);
    setShowAddModal(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "universities") {
      if (isEditing) {
        updateUniversity(editId, uniForm);
      } else {
        addUniversity(uniForm);
      }
      setUniForm({ name: "", location: "", description: "", image: "", students: "1,000+" });
    } else if (activeTab === "courses") {
      if (isEditing) {
        updateCourse(editId, courseForm);
      } else {
        addCourse(courseForm);
      }
      setCourseForm({ name: "", universityId: "", duration: "3 Years", category: "Technology" });
    }
    setShowAddModal(false);
    setIsEditing(false);
    setEditId(null);
  };

  const openAddModal = () => {
    setIsEditing(false);
    setEditId(null);
    if (activeTab === "universities") {
      setUniForm({ name: "", location: "", description: "", image: "", students: "1,000+" });
    } else {
      setCourseForm({ name: "", universityId: "", duration: "3 Years", category: "Technology" });
    }
    setShowAddModal(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex pt-20 transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-card-border hidden lg:flex flex-col p-6 fixed h-[calc(100vh-80px)] transition-colors duration-300">
        <div className="space-y-2">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "universities", label: "Universities", icon: Building2 },
            { id: "courses", label: "Courses", icon: BookOpen },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === item.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-secondary/60 hover:bg-secondary/5 hover:text-secondary"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow lg:ml-64 p-6 md:p-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-secondary capitalize">{activeTab}</h1>
            <p className="text-secondary/60">Manage your platform data and settings.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto relative">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary/40" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-card-border bg-card focus:ring-2 focus:ring-primary outline-none text-sm text-secondary transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {(activeTab === "universities" || activeTab === "courses") && (
              <button 
                onClick={openAddModal}
                className="bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
              >
                <Plus size={24} />
              </button>
            )}
            <div className="relative">
              <button 
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="bg-card border border-card-border p-2.5 rounded-xl text-secondary hover:bg-secondary/5 relative transition-colors"
              >
                <Bell size={24} />
                {isMounted && notifications.length > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
                )}
              </button>

              <AnimatePresence>
                {showNotifDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-card rounded-2xl shadow-2xl border border-card-border z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-card-border flex justify-between items-center">
                      <h3 className="font-bold text-secondary">Notifications</h3>
                      <button onClick={clearNotifications} className="text-xs font-bold text-primary">Clear All</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {isMounted && notifications.length > 0 ? (
                        notifications.map((notif) => (
                          <div key={notif.id} className="p-4 border-b border-card-border hover:bg-secondary/5 transition-colors">
                            <p className="text-sm font-bold text-secondary">{notif.title}</p>
                            <p className="text-xs text-secondary/60 mb-1">{notif.description}</p>
                            <p className="text-[10px] text-secondary/40">{notif.time}</p>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-secondary/40 text-sm">No new notifications</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Universities", value: universities.length, icon: Building2, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
                { label: "Total Courses", value: courses.length, icon: BookOpen, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
                { label: "Pending Reviews", value: "12", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
                { label: "Reports", value: "3", icon: BarChart3, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card p-6 rounded-[2rem] border border-card-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`${stat.bg} ${stat.color} ${stat.border} border w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <stat.icon size={24} />
                  </div>
                  <p className="text-sm font-semibold text-secondary/50 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-secondary">
                    {isMounted ? stat.value : "0"}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="bg-card p-8 rounded-[2.5rem] border border-card-border shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-secondary flex items-center gap-2">
                  <Bell size={20} className="text-primary" />
                  Recent Activity
                </h3>
                <button onClick={clearNotifications} className="text-xs font-bold text-primary hover:underline">Clear History</button>
              </div>
              <div className="space-y-4">
                {isMounted && notifications.slice(0, 5).map((notif, i) => (
                  <motion.div 
                    key={notif.id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-secondary/5 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center overflow-hidden">
                      {notif.type === 'university' ? <Building2 size={20} /> : <BookOpen size={20} />}
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-bold text-secondary">{notif.title}</p>
                      <p className="text-xs text-secondary/60 font-medium">{notif.description}</p>
                    </div>
                    <p className="text-[10px] font-bold text-secondary/30 uppercase tracking-tighter">{notif.time}</p>
                  </motion.div>
                ))}
                {(!isMounted || notifications.length === 0) && (
                  <div className="py-12 text-center text-secondary/30">
                    <p className="font-bold uppercase tracking-widest text-xs">No recent activity</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="bg-card p-8 rounded-[2.5rem] border border-card-border shadow-sm space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-secondary mb-2">Platform Settings</h3>
              <p className="text-secondary/60">Configure your administrative preferences.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-secondary flex items-center gap-2">
                  <Users size={18} className="text-primary" />
                  General
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/5 border border-transparent hover:border-primary/20 transition-all">
                    <div>
                      <p className="text-sm font-bold text-secondary">Maintenance Mode</p>
                      <p className="text-xs text-secondary/40">Temporarily disable public access</p>
                    </div>
                    <div className="w-12 h-6 bg-secondary/10 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/5 border border-transparent hover:border-primary/20 transition-all">
                    <div>
                      <p className="text-sm font-bold text-secondary">Public Registration</p>
                      <p className="text-xs text-secondary/40">Allow students to create accounts</p>
                    </div>
                    <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-secondary flex items-center gap-2">
                  <Bell size={18} className="text-primary" />
                  Notifications
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/5 border border-transparent hover:border-primary/20 transition-all">
                    <div>
                      <p className="text-sm font-bold text-secondary">Email Alerts</p>
                      <p className="text-xs text-secondary/40">Receive daily summary emails</p>
                    </div>
                    <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/5 border border-transparent hover:border-primary/20 transition-all">
                    <div>
                      <p className="text-sm font-bold text-secondary">System Sounds</p>
                      <p className="text-xs text-secondary/40">Play sound on new notifications</p>
                    </div>
                    <div className="w-12 h-6 bg-secondary/10 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-card-border flex justify-end gap-4">
              <button className="px-6 py-3 rounded-2xl font-bold text-secondary bg-secondary/5 hover:bg-secondary/10 transition-colors">
                Reset Defaults
              </button>
              <button className="px-8 py-3 rounded-2xl font-bold text-white bg-primary shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {(activeTab === "universities" || activeTab === "courses") && (
          <div className="bg-card rounded-3xl border border-card-border shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-secondary/5 border-b border-card-border">
                    <th className="px-8 py-5 text-sm font-bold text-secondary/60 uppercase tracking-wider">Name</th>
                    {activeTab === "universities" ? (
                      <th className="px-8 py-5 text-sm font-bold text-secondary/60 uppercase tracking-wider">Location</th>
                    ) : (
                      <th className="px-8 py-5 text-sm font-bold text-secondary/60 uppercase tracking-wider">University</th>
                    )}
                    <th className="px-8 py-5 text-sm font-bold text-secondary/60 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border">
                  {isMounted && (activeTab === "universities" ? universities : courses)
                    .filter((item) =>
                      (item.name || "").toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-secondary/5 transition-colors group">
                        <td className="px-8 py-5">
                          <p className="font-bold text-secondary group-hover:text-primary transition-colors">{item.name}</p>
                        </td>
                        <td className="px-8 py-5">
                          <p className="text-secondary/60 font-medium">
                            {activeTab === "universities" ? item.location : item.universityName}
                          </p>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end gap-2">
                            <button 
                              onClick={() => activeTab === "universities" ? openEditModal(item) : openEditCourseModal(item)}
                              className="p-2 text-secondary/40 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                            >
                              <Edit size={18} />
                            </button>
                            <button 
                              onClick={() => activeTab === "universities" ? deleteUniversity(item.id) : deleteCourse(item.id)}
                              className="p-2 text-secondary/40 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {isMounted && (activeTab === "universities" ? universities : courses).length === 0 && (
                <div className="py-20 text-center text-secondary/30">
                  <p className="font-bold uppercase tracking-widest text-sm">No items found</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card rounded-[2rem] p-8 w-full max-w-lg shadow-2xl border border-card-border"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-secondary">
                  {isEditing ? "Edit" : "Add New"} {activeTab === "universities" ? "University" : "Course"}
                </h2>
                <button onClick={() => setShowAddModal(false)} className="text-secondary/40 hover:text-secondary">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                {activeTab === "universities" ? (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">University Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                        value={uniForm.name}
                        onChange={(e) => setUniForm({...uniForm, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">Location</label>
                      <input 
                        required
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                        value={uniForm.location}
                        onChange={(e) => setUniForm({...uniForm, location: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">Image URL</label>
                      <input 
                        required
                        type="url" 
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                        value={uniForm.image}
                        onChange={(e) => setUniForm({...uniForm, image: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">Description</label>
                      <textarea 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none h-24 text-secondary"
                        value={uniForm.description}
                        onChange={(e) => setUniForm({...uniForm, description: e.target.value})}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">Course Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                        value={courseForm.name}
                        onChange={(e) => setCourseForm({...courseForm, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-secondary mb-1">Select University</label>
                      <select 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                        value={courseForm.universityId}
                        onChange={(e) => setCourseForm({...courseForm, universityId: e.target.value})}
                      >
                        <option value="">Choose a university</option>
                        {universities.map(u => (
                          <option key={u.id} value={u.id}>{u.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-secondary mb-1">Duration</label>
                        <input 
                          required
                          type="text" 
                          className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                          value={courseForm.duration}
                          onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-secondary mb-1">Category</label>
                        <input 
                          required
                          type="text" 
                          className="w-full px-4 py-3 rounded-xl border border-card-border bg-background focus:ring-2 focus:ring-primary outline-none text-secondary"
                          value={courseForm.category}
                          onChange={(e) => setCourseForm({...courseForm, category: e.target.value})}
                        />
                      </div>
                    </div>
                  </>
                )}
                
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-6 py-3 rounded-xl font-bold text-secondary bg-secondary/5 hover:bg-secondary/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-xl font-bold text-white bg-primary hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all"
                  >
                    {isEditing ? "Save Changes" : `Add ${activeTab === "universities" ? "University" : "Course"}`}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
