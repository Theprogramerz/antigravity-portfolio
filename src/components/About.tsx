"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative">
              {/* Image Placeholder with antigravity feel */}
              <div className="aspect-[4/5] rounded-2xl glass overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent mix-blend-overlay z-10 transition-opacity group-hover:opacity-0" />
                <div className="w-full h-full bg-surface flex items-center justify-center">
                  {/* Using a placeholder since user didn't provide image yet */}
                  <span className="text-gray-500 font-light tracking-widest uppercase">Profile Image</span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -z-10" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Me</span>
            </h2>
            
            <div className="space-y-6 text-gray-300 font-light leading-relaxed text-lg">
              <p>
                I am a highly motivated Business Intelligence and Artificial Intelligence graduate based in Pakistan. My journey in technology is driven by a deep fascination with how data can be transformed into actionable, predictive insights.
              </p>
              <p>
                Currently, I specialize in Machine Learning, Data Analysis, Python Development, and Predictive Modeling. I have a proven track record of bridging the gap between raw data and strategic decision-making, utilizing tools like Python, SQL, Power BI, and Tableau.
              </p>
              <p>
                My mission is to build intelligent systems that solve real-world problems. Whether it's crafting an intuitive dashboard, cleaning complex datasets, or deploying a machine learning model, I approach every challenge with an analytical mindset and an eye for innovation.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: "Location", value: "Pakistan" },
                { label: "Degree", value: "BS in AI" },
                { label: "Focus", value: "Machine Learning" },
                { label: "Availability", value: "Open to Work" },
              ].map((item, idx) => (
                <div key={idx} className="glass p-4 rounded-xl border border-surface-hover hover:border-accent/50 transition-colors">
                  <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
