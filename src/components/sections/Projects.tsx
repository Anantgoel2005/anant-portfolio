"use client";
import { motion } from "framer-motion";
import { ExternalLink, Activity, Gamepad2, Brain, BarChart3, ShieldAlert } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "PathWise Traffic Dashboard",
      description: "Real-time AI traffic monitoring system processing MJPEG video streams. Implements YOLO-World and ByteTrack for vehicle detection, with a BEV (Bird's-Eye View) radar engine and Time-to-Collision (TTC) hazard analysis.",
      tech: ["YOLOv10", "ByteTrack", "FastAPI", "React", "WebSocket", "Scikit-Learn"],
      icon: <Activity className="text-primary" size={24} />,
      github: "https://github.com/Anantgoel2005",
      featured: true,
    },
    {
      title: "TETR.IO Autonomous Bot",
      description: "Screen-reading heuristic bot that plays TETR.IO automatically. Uses a 9-0 stacking strategy, Dellacherie evaluation algorithm, and 1-piece lookahead to execute high-speed Tetris line clears.",
      tech: ["Python", "OpenCV", "MSS", "Numpy", "Heuristic AI"],
      icon: <Gamepad2 className="text-primary" size={24} />,
      github: "https://github.com/Anantgoel2005",
      featured: true,
    },
    {
      title: "Pneumonia Detection API",
      description: "Deep learning application for detecting pneumonia from chest X-ray images. Built with PyTorch and deployed as a robust Flask REST API.",
      tech: ["PyTorch", "Flask", "Python", "Deep Learning"],
      icon: <Brain className="text-primary" size={24} />,
      github: "https://github.com/Anantgoel2005",
      featured: false,
    },
    {
      title: "Indian Stock Analyzer",
      description: "Desktop application for tracking and analyzing Indian stock market data. Includes automated build pipelines using PyInstaller for easy distribution.",
      tech: ["Python", "PyInstaller", "Data Analytics"],
      icon: <BarChart3 className="text-primary" size={24} />,
      github: "https://github.com/Anantgoel2005",
      featured: false,
    },
    {
      title: "Fog IDS Simulator",
      description: "MATLAB-based Network Intrusion Detection System simulation for Fog computing environments. Utilizes CUSUM logic to detect anomalies.",
      tech: ["MATLAB", "Networking", "Algorithms"],
      icon: <ShieldAlert className="text-primary" size={24} />,
      github: "https://github.com/Anantgoel2005",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-24 relative px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-mono">
            <span className="text-primary">04.</span> Projects
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-panel p-6 rounded-lg flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 group border border-border/50 hover:border-primary/50 relative overflow-hidden ${
                project.featured ? "md:col-span-2 lg:col-span-2 bg-secondary/30" : ""
              }`}
            >
              {project.featured && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors"></div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-background rounded-lg border border-border group-hover:border-primary/50 transition-colors">
                  {project.icon}
                </div>
                <div className="flex space-x-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
