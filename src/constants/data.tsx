import { Github, Linkedin, Twitter, Youtube } from "lucide-react";

export interface SocialLink {
  name: string;
  icon: React.ElementType;
  link: string;
  color: string;
}

export const personalInfo = {
  name: "Miko Sanjaya",
  role: "Web Developer",
  bio: "Hi, My name's miko i like building websites that are fast and responsive for my clients, i hope you guys like what you see.",
  email: "mikosanjaya112@gmail.com",
  location: "Indonesia",
};

export const projects = [1, 2, 3, 4, 5, 6];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", icon: Github, link: "#", color: "hover:text-white" },
  { name: "LinkedIn", icon: Linkedin, link: "#", color: "hover:text-blue-400" },
  { name: "Twitter", icon: Twitter, link: "#", color: "hover:text-sky-400" },
  { name: "YouTube", icon: Youtube, link: "#", color: "hover:text-red-400" },
];

export const experiences = [
  {
    title: "Frontend Developer",
    company: "Freelance",
    period: "2023 — Present",
    desc: "Building modern web apps with React and Tailwind.",
  },
  {
    title: "Wordpress Developer Intern",
    company: "Internship",
    period: "2023-2024",
    desc: "Drag and drop and voila! your website's ready!",
  },
  {
    title: "Backend Developer",
    company: "Internship",
    period: "2023-present",
    desc: "to maintain data and security of company's database",
  },
];

export const tools = [
  "Figma",
  "VS Code",
  "Git & GitHub",
  "Docker",
  "Postman",
];

export const goals = [
  "Launch my own company",
  "Grow Twitch streaming channel",
  "Learn new frameworks and libraries",
];

export const achievements = [
  { title: "Projects", value: "50+", desc: "Completed projects", color: "yellow" },
];

export const skills = [
  {
    category: "Frontend",
    skills: ["React", "TypeScript", "Tailwind", "Framer Motion"],
  },
];

export const certificates = [
  "Frontend Nanodegree",
  "Docker Essentials",
];

export const animatedBlobs = [
  {
    className:
      "top-[-10%] left-[-5%] w-[800px] h-[800px] bg-gradient-to-br from-violet-600 to-pink-500 opacity-40 blur-[180px]",
    animate: {
      x: [0, 150, -100, 0],
      y: [0, -80, 60, 0],
      scale: [1, 1.2, 0.9, 1],
    },
    duration: 20,
  },
];
const Test = () => <div>Hello</div>;
export default Test;
