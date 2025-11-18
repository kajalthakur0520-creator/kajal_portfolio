import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import clsx from "clsx";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6"
  >
    <path d="M20.52 3.48A11.92 11.92 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.12.55 4.1 1.52 5.86L0 24l6.39-1.66A11.91 11.91 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.19-3.48-8.52zm-8.56 17.17a10.02 10.02 0 0 1-5.35-1.52l-.38-.23-3.8.99.99-3.7-.25-.38A10.01 10.01 0 1 1 12 22.65zm5.08-7.13c-.28-.14-1.64-.81-1.89-.91-.25-.11-.43-.14-.61.14s-.7.91-.86 1.1c-.16.19-.32.21-.6.07-.28-.14-1.18-.44-2.25-1.38-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47-.16 0-.35 0-.53 0s-.5.07-.76.36c-.25.28-.96.94-.96 2.3 0 1.36.99 2.67 1.12 2.85.14.19 1.94 2.96 4.7 4.15.66.28 1.17.45 1.57.58.66.21 1.27.18 1.75.11.53-.08 1.64-.67 1.87-1.32.23-.64.23-1.19.16-1.32-.07-.14-.25-.23-.53-.37z" />
  </svg>
);


  const TelegramIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
    >
      <path d="M21.5 2.5l-19 8.5 4.5 2 2 6 3-5 6-2 3.5 2.5-1.5-8z" />
    </svg>
  );

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/kajal-thakur-27a470283", label: "LinkedIn" },
    { icon: WhatsAppIcon, href: "https://wa.me/918638519571", label: "WhatsApp" },

    { icon: TelegramIcon, href: "https://t.me/Kajal_Thakur23", label: "Telegram" },
    { icon: Mail, href: "mailto:kajalthakur0520@gmail.com", label: "Email" },

  ];

  // Intersection Observer
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            setVisible(false); // reset so animation happens again on scroll
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <footer className="py-12 bg-secondary/20 border-t border-border/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo and tagline */}
          <div
            className={clsx(
              "text-center md:text-left transition-all duration-700",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <div
              className={clsx(
                "text-2xl font-bold text-gradient mb-2 transition-all duration-700",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              Kajal Thakur
            </div>
            <p
              className={clsx(
                "text-muted-foreground text-sm mb-1 transition-all duration-700 delay-100",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              Building the future, one line of code at a time.
            </p>
            <p
              className={clsx(
                "text-white/70 text-sm mt-1 transition-all duration-700 delay-200",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
            >
              📞 +91-8638519571
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  className={clsx(
                    "bg-white/10 hover:bg-white/20 text-white rounded-full transition-transform duration-500 transform hover:scale-110",
                    visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                    `transition-delay-[${index * 150}ms]`
                  )}
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 mt-8 border-t border-border/50">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Kajal Thakur. All rights reserved. Crafted with love{" "}
            <span className="text-red-500 animate-bounce">❤️</span> and dedication.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
