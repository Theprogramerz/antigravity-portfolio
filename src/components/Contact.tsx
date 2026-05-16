"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Download } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted", formState);
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-surface-hover">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 space-y-8"
          >
            <div className="glass p-6 rounded-2xl border border-surface-hover flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Email</h4>
                <p className="text-gray-400 font-light text-sm">Drop me a line anytime</p>
                <a href="mailto:pashtoon2312@gmail.com" className="text-accent hover:underline mt-2 inline-block">pashtoon2312@gmail.com</a>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-surface-hover flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Location</h4>
                <p className="text-gray-400 font-light text-sm">Pakistan</p>
                <p className="text-gray-500 text-sm mt-2">Available for remote roles worldwide</p>
              </div>
            </div>

            <div className="pt-6">
              <p className="text-white font-medium mb-4">Connect with me</p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full glass border border-surface-hover flex items-center justify-center text-gray-400 hover:text-white hover:border-accent transition-all hover:-translate-y-1">
                  <Github size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full glass border border-surface-hover flex items-center justify-center text-gray-400 hover:text-white hover:border-accent transition-all hover:-translate-y-1">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="flex-1 rounded-full glass border border-surface-hover flex items-center justify-center gap-2 text-gray-300 hover:text-white hover:border-accent transition-all hover:-translate-y-1 font-medium text-sm">
                  Resume <Download size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl border border-surface-hover space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                  placeholder="Hello Abdullah, I would like to discuss..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-blue-600 text-white font-medium py-4 rounded-xl flex items-center justify-center gap-2 transition-colors antigravity-shadow"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="container mx-auto px-6 mt-24 text-center pb-8">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Abdullah Waheed. Designed with <span className="text-accent">Antigravity</span> aesthetics.
        </p>
      </div>
    </section>
  );
}
