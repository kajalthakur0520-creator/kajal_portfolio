import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import clsx from "clsx";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A e-commerce solution creating a website with React, Node.js, and Stripe integration. Features include user authentication, product management, and saving order in cart.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      tech: ["React", "Node.js",  "Tailwind CSS"],
      github: "#",
      live: "#"
    },
    {
      title: "Medibot",
      description: "Medibot is an AI-powered health assistant that identifies diseases based on user-input symptoms. It provides accurate remedies and guidance, helping users manage health issues efficiently.",
      image: "/src/assets/robot.jpeg",
      tech: ["HTML", "CSS", "Javascript","Data Manipulation"],
      github: "#",
      live: "#"
    },
    {
      title: "Balram Panda Trust",
      description: "Balaram Panda Trust is a charitable organization dedicated to community welfare and social development. Developed and maintained the organization’s official website to showcase its initiatives in education, health, and skill development.",
      image: "/src/assets/trust.jpeg",
      tech: ["HTML", "CSS", "Tailwind CSS", "Javacript"],
      github: "#",
      live: "https://balarampandatrust.org/"
    },
    {
      title: "Multilingual AI-Powered Language Translator",
      description: "Developed a GUI-based multilingual translator using NLP and Google Translate models. Enabled users to translate text between 100+ global languages with dropdown selection and real-time output.",
      image: "/src/assets/translator.jpg",
      tech: ["Python", "TKinter", "Deep Translator(Google Translate API)"],
      github: "#",
      live: "#"
    },
    
    {
      title: "Career Predictor",
      description: "Career Predictor tool that recommends suitable career paths based on a user’s interests and skills. It provides personalized guidance to help students make informed career decisions.",
      image: "/src/assets/forcareer.jpg",
      tech: ["React", "Javacript", "APIs"],
      github: "#",
      live: "#"
    },
    {
      title: "ResumeGenie",
      description: "Resume Genie is a tool that helps users create basic resumes by entering personal and professional information. It generates a simple, formatted resume for job applications.",
      image: "/src/assets/resumegin.jpeg",
      tech: ["HTML", "CSS", "Javascript"],
      github: "#",
      live: "#"
    }
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  return (
    <section id="projects" className="py-20 bg-secondary/20" ref={sectionRef}>
      <div className="container mx-auto px-6">
        {/* Section heading */}
        <div className={clsx(
          "text-center mb-16 transition-all duration-700",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work, demonstrating my skills in modern web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={clsx(
                "bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden transform transition-all duration-700 hover:scale-105 hover:shadow-xl group",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                `delay-${index * 150}`
              )}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{project.description}</p>
                
                {/* Tech badges */}
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className={clsx(
                        "text-xs transition-transform duration-500 hover:scale-110",
                        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5",
                        `delay-${techIndex * 100}`
                      )}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 transition-transform duration-300 hover:scale-110 hover:shadow-md"
                  >
                    <Github className="h-4 w-4" /> Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 transition-transform duration-300 hover:scale-105 hover:shadow-md"
                    onClick={() => window.open("https://balarampandatrust.org/", "_blank")}
>
                    <ExternalLink className="h-4 w-4" /> Live Demo
                 </Button>

                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating animation for badges (optional) */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Projects;
