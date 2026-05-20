"use client";
import { motion } from "framer-motion";

export default function Timeline() {
  const experiences = [
    {
      id: 1,
      role: "AI Systems Engineer",
      company: "PathWise Labs",
      date: "2024 - Present",
      description: "Architected a real-time traffic monitoring dashboard using YOLO-World and ByteTrack. Implemented BEV (Bird's Eye View) mapping and Time-to-Collision (TTC) hazard detection engines.",
      tags: ["Python", "FastAPI", "React", "YOLO", "OpenCV"],
    },
    {
      id: 2,
      role: "Embedded Hardware Intern",
      company: "Tech Innovations",
      date: "2023 - 2024",
      description: "Designed custom PCBs and integrated sensor networks over Encrypted LoRa. Tuned BLDC motors for precision robotics applications.",
      tags: ["C++", "PCB Design", "LoRa", "IoT", "Motors"],
    },
    {
      id: 3,
      role: "Software Developer",
      company: "Catalyst Research",
      date: "2022 - 2023",
      description: "Developed simulation tools for Fog Network Intrusion Detection Systems (IDS) using CUSUM logic in MATLAB.",
      tags: ["MATLAB", "Networking", "Security", "Algorithms"],
    },
  ];

  return (
    <section id="experience" className="py-24 relative px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-mono">
            <span className="text-primary">02.</span> Experience
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-border"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-center justify-between md:justify-normal w-full mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full glow z-10 box-content border-4 border-background"></div>

              <div className="ml-8 md:ml-0 md:w-5/12 w-full glass-panel p-6 rounded-lg hover:border-primary/30 transition-colors">
                <div className="flex flex-col mb-2">
                  <span className="text-primary font-mono text-sm mb-1">{exp.date}</span>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <h4 className="text-lg text-muted-foreground">{exp.company}</h4>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium text-primary-foreground bg-primary/20 text-primary rounded border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
