"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "AI / Computer Vision",
      skills: ["Python", "PyTorch", "OpenCV", "YOLO-World", "ByteTrack", "Scikit-Learn", "Numpy"],
    },
    {
      title: "Edge / IoT / Hardware",
      skills: ["C/C++", "PCB Design", "BLDC Motor Tuning", "LoRa Networks", "MATLAB", "Sensor Fusion"],
    },
    {
      title: "Backend & Architecture",
      skills: ["FastAPI", "Flask", "Node.js", "WebSockets", "SQLAlchemy", "System Design"],
    },
    {
      title: "Frontend & Web",
      skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
  ];

  return (
    <section id="skills" className="py-24 relative px-4 sm:px-6 lg:px-8 border-t border-border/50 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-mono">
            <span className="text-primary">03.</span> Tech_Stack
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
                <span className="text-primary mr-2 font-mono">{`{`}</span>
                {category.title}
                <span className="text-primary ml-2 font-mono">{`}`}</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium text-muted-foreground bg-background rounded-md border border-border hover:text-primary hover:border-primary/50 transition-colors cursor-default"
                  >
                    {skill}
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
