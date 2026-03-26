import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Users, ShieldCheck, Database, Star } from "lucide-react";

function Departments() {

  // ✅ INLINE JSON
  const data = {
    department: [
      { id: 1, name: "AI & DS", teams: 12, mentors: 4 },
      { id: 2, name: "AI & ML", teams: 2, mentors: 2 },
      { id: 3, name: "Biomedical", teams: 2, mentors: 2 },
      { id: 4, name: "Biotech", teams: 2, mentors: 2 },
      { id: 5, name: "Civil", teams: 3, mentors: 3 },
      { id: 6, name: "CSBS", teams: 17, mentors: 1 },
      { id: 7, name: "CSE", teams: 32, mentors: 6 },
      { id: 8, name: "CSE (AI & ML)", teams: 9, mentors: 3 },
      { id: 9, name: "CSE (Cyber Security)", teams: 2, mentors: 1 },
      { id: 10, name: "CSE (IoT)", teams: 18, mentors: 1 },
      { id: 11, name: "Cyber Security", teams: 4, mentors: 1 },
      { id: 12, name: "ECE", teams: 2, mentors: 1 },
      { id: 13, name: "EEE", teams: 1, mentors: 1 },
      { id: 14, name: "IT", teams: 37, mentors: 2 }
    ]
  };

  const [activeIndex, setActiveIndex] = useState(0);
  const departments = data?.department || [];
  const currentDept = useMemo(() => departments[activeIndex], [activeIndex, departments]);

  // --- 3D TILT LOGIC ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const splitText = (text) => text.split("");

  return (
    <section
      id="departments"
      className="relative py-20 px-6 min-h-[700px] flex items-center overflow-hidden bg-white"
    >
      {/* Background Grid */}
      <motion.div 
        animate={{ opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{ 
          backgroundImage: `
            linear-gradient(#3b82f6 1px, transparent 1px),
            linear-gradient(90deg, #063073 1px, transparent 1px)
          `, 
          backgroundSize: '50px 50px' 
        }} 
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        
        {/* HEADER */}
       <div className="mb-16 pl-6">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <motion.div 
              animate={{ rotate: [0, 15, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Star size={14} className="text-blue-700 fill-blue-700" />
            </motion.div>

            <h2 className="text-slate-900 uppercase tracking-[0.2em] font-bold text-[11px]">
              Departmental Analytics
            </h2>
          </div>

          {/* Selective Gradient Title */}
          <div className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none flex flex-wrap items-baseline gap-x-4">

            {/* DEPARTMENTAL (Black) */}
            <div className="flex">
              {splitText("DEPARTMENTAL").map((letter, i) => (
                <motion.span
                  key={`dep-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="inline-block text-slate-900"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* REGISTRY (Radial Blue Gradient) */}
            <div className="flex">
              {splitText("REGISTRY").map((letter, i) => (
                <motion.span
                  key={`reg-${i}`}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.04 }}
                  className="inline-block bg-[radial-gradient(circle,_#2563eb_0%,_#1e3a8a_40%,_#0b1f5e_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(37,99,235,0.3)]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

          </div>

          {/* Underline */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "130px" }}
            transition={{ duration: 0.8 }}
            className="h-[6px] bg-blue-800 mt-6 rounded-full"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          
          {/* LEFT SIDE MENU */}
          <div className="flex flex-col gap-1.5 max-h-[450px] pr-4 overflow-y-auto custom-scrollbar 
                          bg-white/40 backdrop-blur-md rounded-2xl p-3 border border-white/30 shadow-lg">
            {departments.map((dept, idx) => (
              <div
                key={dept.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className="relative cursor-pointer"
              >
                <motion.div
                  layout
                  animate={{ 
                    x: activeIndex === idx ? 12 : 0,
                    backgroundColor: activeIndex === idx ? "#ffffff" : "rgba(255,255,255,0)"
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={`p-4 rounded-xl flex items-center justify-between border ${
                    activeIndex === idx
                      ? "border-slate-200 shadow-md"
                      : "border-transparent"
                  } transition-all`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-[10px] font-bold ${
                      activeIndex === idx ? "text-blue-800" : "text-slate-500"
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <h3 className={`text-lg font-black uppercase tracking-tight ${
                      activeIndex === idx ? "text-slate-900" : "text-slate-600"
                    }`}>
                      {dept.name}
                    </h3>
                  </div>

                  {activeIndex === idx && (
                    <motion.div layoutId="arrow-icon">
                       <ArrowRight className="text-blue-800" size={16} />
                    </motion.div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE DATA CARD */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateY,
              rotateX,
              transformStyle: "preserve-3d",
              perspective: "1000px"
            }}
            className="relative h-[450px] w-full bg-slate-50 rounded-[2.5rem] p-8 md:p-10 overflow-hidden border border-blue-100 shadow-2xl"
          >
            
            <motion.div 
               style={{ translateZ: "60px" }}
               className="absolute top-6 right-6 opacity-[0.03] pointer-events-none"
            >
              <h4 className="text-[12rem] font-black leading-none uppercase select-none">
                {currentDept?.name?.substring(0, 1)}
              </h4>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative z-10 h-full flex flex-col justify-between"
              >
                <div style={{ transform: "translateZ(40px)" }}>
                  <div className="inline-flex items-center gap-2 bg-blue-700 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                     <Database size={10} /> Entry_{activeIndex + 1}
                  </div>
                  
                  <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase leading-none tracking-tighter mb-4">
                    {currentDept?.name}
                  </h3>
                  
                  <p className="text-slate-500 text-sm font-medium leading-relaxed border-l-2 border-slate-200 pl-4 max-w-xs">
                    Managing technical excellence within the {currentDept?.name} domain.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4" style={{ transform: "translateZ(80px)" }}>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-3xl border border-slate-100 hover:bg-blue-100 hover:text-blue-800 shadow-sm"
                  >
                     <Users className="text-blue-700 mb-3" size={20} />
                     <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1">Teams</p>
                     <p className="text-3xl font-black text-slate-900 tracking-tighter">{currentDept?.teams}</p>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-3xl border hover:bg-blue-100 hover:text-blue-800 shadow-sm"
                  >
                     <ShieldCheck className="text-slate-400 mb-3" size={20} />
                     <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mb-1">Mentors</p>
                     <p className="text-3xl font-black text-slate-900 tracking-tighter">{currentDept?.mentors}</p>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Departments;