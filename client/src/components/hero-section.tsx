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
    texts: ["Game Developer", "Web Developer", "AI & Tech"],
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
      
      {/* Additional animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-full blur-xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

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
              <motion.span 
                className="text-white inline-block"
                initial={{ opacity: 0, x: -30, rotateY: -90 }}
                animate={isVisible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ duration: 1, delay: 0.6, ease: "backOut" }}
              >
                Avanish
              </motion.span>
              <motion.span 
                className="block portfolio-text-gradient inline-block"
                initial={{ opacity: 0, x: 30, rotateY: 90 }}
                animate={isVisible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ duration: 1, delay: 0.8, ease: "backOut" }}
              >
                Kumar
              </motion.span>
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
              Building AI Agents, Content Creator helping 500K+ audience land tech jobs, 
              Mentored 12000+ students since 2020
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={() => handleNavClick("#projects")}
                  size="lg"
                  className="bg-white text-black hover:bg-gray-100 font-medium shadow-lg hover:shadow-xl transition-shadow"
                >
                  View My Work
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={() => handleNavClick("#contact")}
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-black font-medium shadow-lg hover:shadow-xl transition-shadow"
                >
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Portrait Image */}
          <motion.div
            className="flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: "backOut" }}
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000"
                alt="Professional portrait of Avanish Kumar"
                className="rounded-2xl shadow-2xl w-80 h-96 object-cover object-center ring-4 ring-white/10"
                loading="lazy"
                initial={{ rotateY: 15 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              {/* Floating elements around the image */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-70"
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full opacity-70"
                animate={{
                  y: [5, -5, 5],
                  rotate: [360, 180, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
