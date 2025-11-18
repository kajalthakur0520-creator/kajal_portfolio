"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Github, Linkedin, Mail ,MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import kajalImage from "@/assets/kajal2_image.jpg";
import ParticlesBackground from "@/components/ParticlesBackground";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Particles background */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>

      {/* Gradient + Floating Orbs */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-pink-600/10 to-indigo-700/40 animate-gradient-x" />
      <motion.div
        className="absolute top-20 left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-pink-400/30 rounded-full blur-2xl"
        animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent animate-pulse">
                  Kajal Kumari Thakur
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-muted-foreground">
                Aspiring Developer
              </h2>
              <p className="text-lg text-muted-foreground max-w-md">
                I build modern, interactive, and visually stunning web
                applications. Passionate about clean code, performance, and
                smooth user experiences.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button
  variant="outline"
  size="icon"
  className="hover:scale-110 transition"
  asChild
>
  <a
    href="https://github.com/your-username"    
    target="_blank"
    rel="noopener noreferrer"
  >
    <Github className="h-5 w-5" />
  </a>
</Button>

<Button
  variant="outline"
  size="icon"
  className="hover:scale-110 transition"
  asChild
>
  <a
    href="https://www.linkedin.com/in/kajal-thakur-27a470283 "   
    target="_blank"
    rel="noopener noreferrer"
  >
    <Linkedin className="h-5 w-5" />
  </a>
</Button>

<Button
  variant="outline"
  size="icon"
  className="hover:scale-110 transition"
  asChild
>
  <a href="mailto:kajalthakur0520@gmail.com">   
    <Mail className="h-5 w-5" />
  </a>
</Button>

<Button
  variant="outline"
  size="icon"
  className="hover:scale-110 transition"
  asChild
>
  <a
    href="https://wa.me/918638519571"   
    target="_blank"
    rel="noopener noreferrer"
  >
    <MessageCircle className="h-5 w-5" />
  </a>
</Button>

            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 transition-transform hover:scale-105"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="hover:scale-105 transition"
              >
                Get In Touch
              </Button>
              <Button
                variant="secondary"
                size="lg"
                asChild
                className="hover:scale-105 transition"
              >
                <a
                  href="/Kajal_CV(6).pdf"
                  download="Kajal_Resume.pdf"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative z-10">
              <img
                src={kajalImage}
                alt="Kajal - Full Stack Developer"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto animate-fadeIn"
              />
            </div>
            {/* Image background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-pink-400 opacity-20 rounded-2xl blur-2xl transform scale-105" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection("about")}
          >
            <ArrowDown className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
