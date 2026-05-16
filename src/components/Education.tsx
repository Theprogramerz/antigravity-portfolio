"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-3xl border border-surface-hover relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <GraduationCap size={100} />
            </div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Science</h3>
              <p className="text-accent font-medium mb-4">Artificial Intelligence</p>
              
              <div className="bg-surface p-4 rounded-xl border border-white/5 mb-4">
                <p className="text-gray-300 font-medium">PAK-AUSTRIA Institute of Information Technology</p>
                <p className="text-gray-500 text-sm mt-1">Haripur, Pakistan</p>
              </div>
              
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                Focused on core concepts of AI, Machine Learning, Data Science, and Software Engineering. Built a strong foundation in statistical analysis and predictive modeling algorithms.
              </p>
            </div>
          </motion.div>

          {/* Achievements / Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-3xl border border-surface-hover relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Award size={100} />
            </div>

            <div className="relative z-10">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Key Strengths & Focus</h3>
              
              <ul className="space-y-4">
                {[
                  "Advanced Data Cleaning & Preprocessing",
                  "Building Predictive Analytics Models",
                  "Designing Interactive Dashboards",
                  "Business Intelligence Reporting",
                  "Statistical Analysis & Data Visualization"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                    <span className="text-gray-300 font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
