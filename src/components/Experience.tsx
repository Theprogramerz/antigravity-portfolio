"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "ZAPTA Technologies",
    role: "Intern",
    period: "Past",
    description: "Assisted in data analysis and machine learning tasks. Developed scripts in Python for data processing and contributed to building predictive models. Collaborated with the technical team to streamline data workflows.",
  },
  {
    company: "RevolveAI",
    role: "Intern",
    period: "Past",
    description: "Worked on artificial intelligence projects focusing on data cleaning, exploratory data analysis, and dashboarding. Gained hands-on experience with industry-standard AI practices.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Experience</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-surface-hover ml-3 md:ml-0 md:border-none space-y-12">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-surface-hover" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative flex flex-col md:flex-row items-center group">
              
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-accent z-10 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`w-full md:w-1/2 pl-8 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
                }`}
              >
                <div className="glass p-8 rounded-2xl border border-surface-hover hover:border-accent/30 transition-all antigravity-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <span className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-medium bg-surface text-accent border border-accent/20">
                    {exp.period}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-gray-400 mb-4 font-medium">{exp.company}</h4>
                  <p className="text-gray-300 font-light leading-relaxed text-sm md:text-base">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
