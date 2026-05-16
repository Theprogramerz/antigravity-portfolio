"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Predictive Sales Analysis",
    description: "Developed a machine learning model to predict future sales based on historical data. Cleaned and processed large datasets using Pandas and utilized Scikit-learn for modeling.",
    tech: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
    github: "#",
    demo: "#"
  },
  {
    title: "Business Intelligence Dashboard",
    description: "Designed and implemented an interactive BI dashboard using Power BI to visualize key performance indicators (KPIs) for a retail client, improving decision-making speed.",
    tech: ["Power BI", "SQL", "Data Modeling"],
    github: "#",
    demo: "#"
  },
  {
    title: "Customer Segmentation Model",
    description: "Applied clustering algorithms to segment customers based on purchasing behavior. The project helped tailor marketing strategies for different demographic groups.",
    tech: ["Python", "Machine Learning", "Tableau"],
    github: "#",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            A selection of my recent work in Data Analysis, Machine Learning, and Business Intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border border-surface-hover hover:border-accent/50 antigravity-shadow flex flex-col h-full"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-surface relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                <div className="w-full h-full bg-blue-900/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <span className="text-gray-600 uppercase tracking-widest text-sm">Project View</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-gray-400 font-light text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-gray-300 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-surface-hover">
                  <a href={project.github} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
                    <Github size={16} /> Code
                  </a>
                  <a href={project.demo} className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2 text-sm font-medium">
                    Live Demo <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
