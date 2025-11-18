import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import clsx from "clsx";

// Custom WhatsApp icon
const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
  >
    <path d="M20.52 3.48a11.85 11.85 0 0 0-16.7 0 11.9 11.9 0 0 0-3.47 8.39 11.86 11.86 0 0 0 2.19 6.3l-1.43 5.23 5.38-1.41a11.9 11.9 0 0 0 6.27 1.69 11.9 11.9 0 0 0 8.39-3.47 11.85 11.85 0 0 0 0-16.7zm-8.52 17.52a9.59 9.59 0 0 1-5.1-1.43l-.36-.21-3.2.84.85-3.12-.23-.37a9.57 9.57 0 1 1 8.04 4.29zM16.3 14.75c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.5.11s-.57.7-.7.84c-.13.14-.25.16-.47.05-.22-.11-.93-.34-1.77-1.09-.65-.58-1.08-1.3-1.2-1.52-.12-.22 0-.34.1-.45.1-.1.22-.25.33-.37.11-.12.15-.2.22-.33.07-.13.04-.25-.02-.36-.06-.11-.5-1.2-.68-1.65-.18-.44-.36-.38-.5-.39-.13-.01-.28-.01-.43-.01s-.36.05-.55.25c-.18.2-.7.69-.7 1.7s.72 1.97.82 2.11c.1.14 1.42 2.18 3.45 3.06 2.03.87 2.03.58 2.39.55.36-.03 1.17-.48 1.34-.94.17-.46.17-.85.12-.94-.06-.08-.22-.14-.44-.25z" />
  </svg>
);

const Contact = () => {
  const contactInfo = [
    { icon: Mail, title: "Email", value: "kajalthakur0520@gmail.com", link: "mailto:kajalthakur0520@gmail.com" },
    { icon: Phone, title: "Phone", value: "+91 8638519571", link: "tel:+918638519571" },
    { icon: MapPin, title: "Location", value: "Birmitrapur, Odisha", link: "#" }
  ];

  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => setVisible(entry.isIntersecting));
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  return (
    <section id="contact" className="py-20" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">

          {/* Section Heading */}
          <div className={clsx(
            "text-center mb-16 transition-all duration-700",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-700 delay-100">
              I'm always open to discussing new opportunities and interesting projects. 
              Let's create something amazing together!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <Card className={clsx(
              "bg-card/50 backdrop-blur-sm border-border/50 transition-transform duration-700 hover:scale-105 hover:shadow-xl",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}>
              <CardHeader>
                <CardTitle>Send me a message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Your Name", "Your Email"].map((placeholder, idx) => (
                  <Input
                    key={idx}
                    placeholder={placeholder}
                    type={placeholder.includes("Email") ? "email" : "text"}
                    className={clsx(
                      "transition-all duration-700",
                      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5",
                      `delay-${idx * 100}`
                    )}
                  />
                ))}
                <Input
                  placeholder="Subject"
                  className={clsx(
                    "transition-all duration-700",
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 delay-200"
                  )}
                />
                <Textarea
                  placeholder="Your message..."
                  className={clsx(
                    "min-h-[120px] transition-all duration-700",
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 delay-300"
                  )}
                />
                <Button className="w-full bg-primary hover:bg-primary/90 glow animate-pulse">
                  Send Message
                </Button>

                {/* Mobile-only icon buttons */}
                <div className="flex gap-4 mt-4 justify-center sm:hidden">
                  <a
                    href="https://wa.me/918638519571"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                  >
                    <WhatsAppIcon />
                  </a>
                  <a
                    href="mailto:kajalthakur0520@gmail.com"
                    className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className={clsx(
                    "flex items-center gap-4 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-all duration-700 hover:scale-105"
                  )}>
                    <div className="p-2 rounded-full bg-primary/10 animate-float">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{info.title}</h4>
                      <a
                        href={info.link}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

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

export default Contact;
