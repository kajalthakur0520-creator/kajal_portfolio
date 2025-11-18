"use client";

import { useRef, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import ParticlesBackground from "@/components/ParticlesBackground";
import { motion, useAnimation, useInView } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"]
    },
    {
      title: "Backend",
      skills: ["Java", "Python", "Node.js", "Express"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "PostgreSQL"]
    },
    {
      title: "AI & ML",
      skills: ["Machine Learning", "Deep Learning", "AI Applications"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "VS Code", "Linux", "Vercel", "Figma"]
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Team Collaboration", "Agile", "Communication"]
    }
  ];

  // Controls & in-view detection for the whole section
  const ref = useRef<HTMLElement | null>(null);
  const controls = useAnimation();
  // useInView from framer-motion monitors the ref element. once: false => will update repeatedly
  const isInView = useInView(ref, { amount: 0.25 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      // reset to hidden when out of view so animation can replay next time
      controls.start("hidden");
    }
  }, [isInView, controls]);

  // Variants for container (stagger) and items (badge animations)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } }
  };

  return (
    <section id="skills" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-pink-500/10 to-indigo-600/20 animate-gradient-x" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } }
          }}
          // note: we control this via the controls hook above
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Technologies, tools, and the strengths I use to build products —
              aligned to my CV and projects.
            </p>
          </div>
        </motion.div>

        {/* Skills Grid - container is controlled so child animations are staggered */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="space-y-4 p-4 rounded-xl bg-card/40 backdrop-blur-sm border border-border/30"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.08 } }
              }}
            >
              <h3 className="text-2xl font-semibold text-primary">{category.title}</h3>

              {/* badges - container uses the same controls to trigger child itemVariants */}
              <motion.div
                className="flex flex-wrap gap-2 mt-2"
                variants={containerVariants}
                initial="hidden"
                animate={controls}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div key={skillIndex} variants={itemVariants}>
                    <Badge
                      variant="secondary"
                      className="px-3 py-1 bg-secondary/50 hover:bg-secondary/70 transition-all cursor-default shadow-sm hover:shadow-md"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
