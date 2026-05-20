"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { GitHubCalendar } from "react-github-calendar";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative px-4 sm:px-6 lg:px-8 border-t border-border/50 bg-secondary/20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-mono">
            <span className="text-primary">05.</span> What's Next?
          </h2>
          <h3 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Get In Touch</h3>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            I'm currently looking for new opportunities in AI engineering, computer vision, and backend systems architecture. Whether you have a question or just want to say hi, my inbox is always open!
          </p>
          <a
            href="mailto:anantgoel2005@gmail.com"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-md transition-colors glow-hover"
          >
            Say Hello <Mail className="ml-2" size={20} />
          </a>
        </motion.div>

        {/* GitHub Contributions Graph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20 p-8 glass-panel rounded-xl border border-border/50 overflow-x-auto"
        >
          <h4 className="text-xl font-bold text-foreground mb-6 font-mono text-left">
            <span className="text-primary">&gt;</span> GitHub Contributions
          </h4>
          <div className="flex justify-center min-w-max mx-auto">
            <GitHubCalendar 
              username="Anantgoel2005" 
              colorScheme="dark"
              theme={{
                dark: ['#18181b', '#164e63', '#0891b2', '#06b6d4', '#22d3ee']
              }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 flex justify-center space-x-8"
        >
          <a href="https://github.com/Anantgoel2005" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <span className="sr-only">GitHub</span>
            <FaGithub size={32} />
          </a>
          <a href="https://www.linkedin.com/in/ag25goel/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin size={32} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
