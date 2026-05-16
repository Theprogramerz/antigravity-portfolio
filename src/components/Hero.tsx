"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
            className="mb-8 relative"
          >
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full p-1 bg-gradient-to-tr from-blue-500 to-indigo-600 antigravity-shadow">
              <div className="w-full h-full rounded-full overflow-hidden bg-surface relative">
                <img 
                  src="/profile.jpg" 
                  alt="Abdullah Waheed" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-accent/10 mix-blend-overlay pointer-events-none"></div>
              </div>
            </div>
            
            {/* Spinning ring animation */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 border border-dashed border-accent/40 rounded-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 px-4 py-2 rounded-full glass border-accent/20 border text-accent text-sm font-medium tracking-wide shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 text-glow">Abdullah Waheed</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-2xl text-gray-400 max-w-2xl mb-10 font-light leading-relaxed"
          >
            Business Intelligence & Artificial Intelligence Graduate specializing in <strong className="text-gray-200 font-medium">Machine Learning</strong> and <strong className="text-gray-200 font-medium">Predictive Modeling</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all hover:scale-105"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href="#"
              className="flex items-center justify-center gap-2 glass px-8 py-4 rounded-full font-medium text-white hover:bg-white/10 transition-all border border-surface-hover hover:border-accent hover:scale-105 antigravity-shadow"
            >
              Download CV <Download size={18} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex gap-6"
          >
            {[
              { icon: <Github size={22} />, href: "https://github.com" },
              { icon: <Linkedin size={22} />, href: "https://linkedin.com" },
              { icon: <Mail size={22} />, href: "mailto:pashtoon2312@gmail.com" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-accent/50 transition-all hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
