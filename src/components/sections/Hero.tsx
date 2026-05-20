"use client";
import { motion } from "framer-motion";
import { Terminal, Download, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[90vh] flex flex-col justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full relative z-10 pt-20">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-2 text-primary font-mono mb-6"
        >
          <Terminal size={20} />
          <span>init system...</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-4">
            Anant Goel
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-muted-foreground mb-6">
            Systems, Software & <span className="text-primary glow">AI Engineer</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Specializing in the intersection of artificial intelligence, real-time computer vision, robust backend architectures, and hardware integration. Building high-performance, deployable systems for the edge.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-md transition-colors glow-hover"
          >
            View Projects <ArrowRight className="ml-2" size={18} />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-foreground border border-border hover:bg-secondary rounded-md transition-colors"
          >
            Download Resume <Download className="ml-2" size={18} />
          </a>
        </motion.div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 aspect-square bg-primary/5 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-1/4 aspect-square bg-accent/5 rounded-full blur-[100px] -z-10 mix-blend-screen pointer-events-none" />
    </section>
  );
}
