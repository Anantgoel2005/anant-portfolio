"use client";
import { motion } from "framer-motion";
import { Cpu, Code2, Network } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Cpu className="text-primary" size={24} />,
      title: "Hardware Integration",
      description: "Bridging the gap between software logic and physical systems. Experience with PCB design, embedded C++, and BLDC motor tuning.",
    },
    {
      icon: <Code2 className="text-primary" size={24} />,
      title: "Backend & Systems",
      description: "Building robust, scalable architectures using Python, FastAPI, and Node.js. Focus on high-performance data pipelines and WebSocket streaming.",
    },
    {
      icon: <Network className="text-primary" size={24} />,
      title: "AI & Computer Vision",
      description: "Deploying edge AI solutions using PyTorch, OpenCV, and YOLO. From BEV mapping in traffic to heuristic game bots.",
    },
  ];

  return (
    <section id="about" className="py-24 relative px-4 sm:px-6 lg:px-8 border-t border-border/50 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-mono">
            <span className="text-primary">01.</span> About_Me
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full glow"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I’m an engineer who loves working at the intersection where the digital meets the physical. Whether it's processing real-time video feeds for urban traffic intelligence or tuning the precise movements of embedded hardware, I enjoy building systems that are robust, efficient, and deployable.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My core philosophy is "bare metal" engineering—stripping away unnecessary abstractions to understand exactly how the system works, from the neural network weights down to the IoT sensor network.
            </p>
          </motion.div>

          <div className="grid gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex gap-4 p-6 rounded-lg glass-panel hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0 mt-1">{feature.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
