"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Code, Brain, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";
import ParticlesBackground from "@/components/ParticlesBackground";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description:
        "Building scalable web applications using React, Node.js, and modern frameworks.",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description:
        "Exploring intelligent systems and applying ML models to real-world problems.",
    },
    {
      icon: Rocket,
      title: "Projects & Innovation",
      description:
        "Developed Medibot, Smart Street Lighting, Career Path Predictor, and more.",
    },
    {
      icon: Users,
      title: "Collaboration & Leadership",
      description:
        "Strong team player with experience in group projects and problem-solving.",
    },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-pink-600/5 to-indigo-700/30 animate-gradient-x" />

      <div className="container mx-auto px-6 relative z-10">
        {/* About Heading */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }} // triggers when 20% of section is visible
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I’m <span className="font-semibold">Kajal Kumari Thakur</span>, a
            B.Tech 4th-year Computer Science student passionate about{" "}
            <span className="text-primary font-medium">
              Full Stack Development
            </span>{" "}
            and{" "}
            <span className="text-primary font-medium">
              Artificial Intelligence
            </span>
            . I enjoy crafting interactive web apps, solving complex problems,
            and applying AI/ML to real-world use cases. With hands-on experience
            in projects like Medibot, Smart Street Lighting, and Career
            Predictor, I aim to combine{" "}
            <span className="font-medium">technical skills</span> with{" "}
            <span className="font-medium">creativity</span> to deliver impactful
            solutions.
          </p>
        </motion.div>

        {/* Highlights Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: false, amount: 0.2 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-border/50 card-hover group hover:scale-105 transition-transform">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 inline-flex p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
