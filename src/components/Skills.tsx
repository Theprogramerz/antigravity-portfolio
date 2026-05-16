"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Python", category: "Core" },
  { name: "SQL", category: "Core" },
  { name: "Machine Learning", category: "AI/ML" },
  { name: "Predictive Analytics", category: "AI/ML" },
  { name: "Pandas", category: "Data" },
  { name: "Scikit-learn", category: "Data" },
  { name: "Data Cleaning", category: "Data" },
  { name: "Power BI", category: "Visualization" },
  { name: "Tableau", category: "Visualization" },
  { name: "Excel", category: "Visualization" },
  { name: "GitHub", category: "Tools" },
  { name: "Business Intelligence", category: "Domain" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            My proficiency spans across multiple domains, focusing on extracting value from data and building predictive systems.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass px-6 py-4 rounded-2xl border border-surface-hover hover:border-accent/50 hover:bg-white/[0.05] transition-all cursor-default antigravity-shadow group"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs text-accent/80 font-medium tracking-wider uppercase group-hover:text-accent transition-colors">
                  {skill.category}
                </span>
                <span className="text-gray-200 font-medium text-lg group-hover:text-white transition-colors">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Strengths Section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Analytics & Reporting",
              desc: "Transforming raw data into clear, actionable reports and interactive dashboards.",
            },
            {
              title: "Predictive Modeling",
              desc: "Applying statistical analysis and machine learning to forecast trends and outcomes.",
            },
            {
              title: "Data Engineering",
              desc: "Cleaning, structuring, and maintaining robust data pipelines for business intelligence.",
            },
          ].map((strength, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="glass p-8 rounded-2xl border border-surface-hover relative overflow-hidden group hover:border-accent/30 transition-all"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <h3 className="text-xl font-bold text-white mb-4">{strength.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{strength.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
