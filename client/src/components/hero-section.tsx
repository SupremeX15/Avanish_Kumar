import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import FloatingParticles from "@/components/floating-particles";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useTypewriter } from "@/hooks/use-typewriter";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);
  
  const typewriterText = useTypewriter({
    texts: ["Game Developer", "Web Developer"],
    speed: 100,
    delayBetweenTexts: 2000,
    deleteSpeed: 50,
    loop: true
  });

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex items-center relative overflow-hidden portfolio-bg-gradient"
    >
      <FloatingParticles />

      <div className="container mx-auto px-6 py-20 pt-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-5xl lg:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-white">Avanish</span>
              <span className="block portfolio-text-gradient">Kumar</span>
            </motion.h1>
            
            <motion.h2
              className="text-2xl lg:text-3xl font-light text-gray-300 mb-6 min-h-[2.5rem] lg:min-h-[3rem]"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {typewriterText}
              <span className="animate-pulse text-white">|</span>
            </motion.h2>
            
            <motion.p
              className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Crafting exceptional digital experiences with modern technologies. 
              Passionate about clean code, innovative solutions, and bringing ideas to life.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <Button
                onClick={() => handleNavClick("#projects")}
                size="lg"
                className="bg-white text-black hover:bg-gray-100 font-medium"
              >
                View My Work
              </Button>
              <Button
                onClick={() => handleNavClick("#contact")}
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black font-medium"
              >
                Get In Touch
              </Button>
            </motion.div>
          </motion.div>

          {/* Portrait Image */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000"
              alt="Professional portrait of Avanish Kumar"
              className="rounded-2xl shadow-2xl w-80 h-96 object-cover object-center ring-4 ring-white/10"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
