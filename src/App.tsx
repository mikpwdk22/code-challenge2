import { useEffect, useState } from "react";
import { motion, easeOut, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Clock,
  Trophy,
  User,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";

import {
  personalInfo,
  projects,
  socialLinks,
  experiences,
  tools,
  goals,
  achievements,
  skills,
  certificates,
  animatedBlobs,
} from "./constants/data";

import pp from "./assets/kirky.jpeg";
import "./index.css";

/* ---------------- animations ---------------- */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      ease: easeOut,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

/* ---------------- app ---------------- */

export default function App() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = (): void => {
      setTime(
        new Date().toLocaleTimeString("id-ID", {
          timeZone: "Asia/Jakarta",
        })
      );
    };

    updateTime();
    const timer: number = window.setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white p-4 font-mono overflow-hidden">
      {/* blobs */}
      {animatedBlobs.map((blob, i: number) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${blob.className}`}
          animate={blob.animate}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="main-grid mx-auto relative z-10"
      >
        {/* profile */}
        <motion.div variants={itemVariants} className="card card-cyan row-span-3">
          <img
            src={pp}
            className="w-20 h-20 rounded-full object-cover mb-2"
            alt="profile"
          />
          <h2 className="section-title">
            <User size={20} />
            {personalInfo.name}
          </h2>
          <p className="text-sm text-slate-300">{personalInfo.bio}</p>
        </motion.div>

        {/* projects */}
        <motion.div variants={itemVariants} className="card card-violet row-span-4">
          <h2 className="section-title">
            <Trophy size={20} />
            Projects
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {projects.map((id: number) => (
              <div
                key={id}
                className="relative aspect-video rounded-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button className="gradient-btn">
                    Open <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* time */}
        <motion.div variants={itemVariants} className="card card-blue row-span-2">
          <h2 className="section-title">
            <Clock size={20} />
            Local Time ({personalInfo.location})
          </h2>
          <p className="text-5xl font-bold">{time}</p>
        </motion.div>

        {/* tools */}
        <motion.div variants={itemVariants} className="card card-green row-span-3">
          <h2 className="section-title">
            <BriefcaseBusiness size={20} />
            Tools
          </h2>
          <ul className="space-y-2 text-sm">
            {tools.map((tool: string, i: number) => (
              <li key={i} className="flex gap-2">
                <span className="bullet bg-green-400" />
                {tool}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* socials */}
        <motion.div variants={itemVariants} className="card row-span-2">
          <h2 className="section-title">Socials</h2>
          <div className="flex gap-4">
            {socialLinks.map((s, i) => {
  const Icon = s.icon;

  return (
    <a
      key={i}
      href={s.link}
      className={s.color}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon size={22} />
    </a>
  );
})}

          </div>
        </motion.div>

        {/* experience */}
        <motion.div variants={itemVariants} className="card row-span-3">
          <h2 className="section-title">Experience</h2>
          {experiences.map(
            (
              e: {
                title: string;
                company: string;
                period: string;
                desc: string;
              },
              i: number
            ) => (
              <div key={i} className="soft-card mb-2">
                <p className="font-semibold">{e.title}</p>
                <p className="text-xs text-slate-400">
                  {e.company} · {e.period}
                </p>
                <p className="text-sm text-slate-300">{e.desc}</p>
              </div>
            )
          )}
        </motion.div>

        {/* goals */}
        <motion.div variants={itemVariants} className="card row-span-2">
          <h2 className="section-title">Goals</h2>
          <ul className="text-sm space-y-1">
            {goals.map((g: string, i: number) => (
              <li key={i}>• {g}</li>
            ))}
          </ul>
        </motion.div>

        {/* achievements */}
        <motion.div variants={itemVariants} className="card row-span-2">
          <h2 className="section-title">Achievements</h2>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map(
              (
                a: { title: string; value: string },
                i: number
              ) => (
                <div key={i} className="stats-box">
                  <p className="text-xl font-bold">{a.value}</p>
                  <p className="text-xs">{a.title}</p>
                </div>
              )
            )}
          </div>
        </motion.div>

        {/* skills */}
        <motion.div variants={itemVariants} className="card row-span-3">
          <h2 className="section-title">Skills</h2>
          {skills.map(
            (
              group: { category: string; skills: string[] },
              i: number
            ) => (
              <div key={i} className="mb-2">
                <p className="font-semibold text-sm">{group.category}</p>
                <ul className="text-xs text-slate-300">
                  {group.skills.map((s: string, j: number) => (
                    <li key={j}>• {s}</li>
                  ))}
                </ul>
              </div>
            )
          )}
        </motion.div>

        {/* certificates */}
        <motion.div variants={itemVariants} className="card row-span-2">
          <h2 className="section-title">Certificates</h2>
          <ul className="text-sm space-y-1">
            {certificates.map((c: string, i: number) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>
        </motion.div>
      </motion.main>
    </div>
  );
}
