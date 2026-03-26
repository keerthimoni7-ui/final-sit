import React from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Award, Star } from "lucide-react";

export default function Mentors() {

  // ✅ JSON DATA INSIDE SAME FILE
  const data = {
    eliteTeams: [
      {
        teamId: "TEAM_ID0623",
        name: "No Mercy",
        lead: "Harish K",
        member: "Kevinash Varman M",
        mentor: "Lekhaa V",
        points: 18200,
        problemSolved: 591,
        rank: 1
      },
      {
        teamId: "TEAM_ID0617",
        name: "Code Titans",
        lead: "Arun S",
        member: "Vignesh R",
        mentor: "G. Meena",
        points: 16500,
        problemSolved: 540,
        rank: 2
      },
      {
        teamId: "TEAM_ID0609",
        name: "Debug Squad",
        lead: "Karthik P",
        member: "Sanjay M",
        mentor: "Divya M A",
        points: 15800,
        problemSolved: 520,
        rank: 3
      }
    ],

    mentors: [
      { id: 1, name: "Lekhaa V", totalMarks: 67400, teamCount: 36, rank: 1 },
      { id: 2, name: "G. Meena", totalMarks: 36600, teamCount: 18, rank: 2 },
      { id: 3, name: "Divya M A", totalMarks: 34700, teamCount: 17, rank: 3 }
    ]
  };

  const { mentors } = data;

  const getIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-16 h-16 text-blue-800" />;
    if (rank === 2) return <Award className="w-12 h-12 text-blue-800" />;
    if (rank === 3) return <Medal className="w-12 h-12 text-blue-800" />;
  };

  const getOrder = (rank) => {
    if (rank === 1) return "order-2 md:order-2";
    if (rank === 2) return "order-1 md:order-1";
    if (rank === 3) return "order-3 md:order-3";
  };

  const splitText = (text) => text.split("");

  return (
    <section
      id="mentors"
      className="relative min-h-screen py-32 px-6 overflow-hidden font-sans bg-white"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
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
              Strategic advisors
            </h2>
          </div>

          {/* Selective Gradient Title */}
          <div className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none flex flex-wrap items-baseline gap-x-4">
            
            {/* TOP (Black) */}
            <div className="flex">
              {splitText("TOP").map((letter, i) => (
                <motion.span
                  key={`top-${i}`}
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

            {/* MENTORS (Radial Blue Gradient) */}
            <div className="flex">
              {splitText("MENTORS").map((letter, i) => (
                <motion.span
                  key={`ment-${i}`}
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

        {/* Podium */}
        <div className="flex flex-col md:flex-row items-end justify-center gap-8 lg:gap-12">
          {mentors.slice(0, 3).map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -12, scale: 1.03 }}
              className={`relative flex flex-col items-center p-12 rounded-[45px] w-full md:w-1/3
                ${getOrder(mentor.rank)}
                ${
                  mentor.rank === 1
                    ? "bg-white/90 border-2 border-blue-200 shadow-lg min-h-[520px]"
                    : "bg-white/80 border border-slate-100 min-h-[440px]"
                }`}
            >
              <div className="mb-10">{getIcon(mentor.rank)}</div>

              <h2 className="text-2xl font-black text-center mb-8 uppercase tracking-tighter text-slate-800">
                {mentor.name}
              </h2>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-10" />

              <div className="grid grid-cols-2 gap-8 w-full">
                <div className="text-center">
                  <p className="text-4xl font-black text-blue-800">
                    {(mentor.totalMarks / 1000).toFixed(1)}K
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mt-3">
                    Total Marks
                  </p>
                </div>

                <div className="text-center border-l border-slate-200">
                  <p className="text-4xl font-black text-slate-900">
                    {mentor.teamCount}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mt-3">
                    Teams Mentored
                  </p>
                </div>
              </div>

              <div className="absolute top-8 right-10 text-slate-100 font-black text-6xl">
                #{mentor.rank}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}