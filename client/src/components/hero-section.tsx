import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useTypewriter } from "@/hooks/use-typewriter";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);
  
  const typewriterText = useTypewriter({
    texts: ["Game Developer", "Web Architect", "AI & Tech"],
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
      className="min-h-screen flex items-center justify-center relative overflow-hidden portfolio-bg-gradient"
    >

      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 pt-24 sm:pt-28 relative z-10 h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center w-full">
          {/* Content */}
          <motion.div
            className="pl-[25px]"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              className="text-3xl sm:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.span 
                className="text-sky-400 inline-block mr-4 font-['Actor']"
                initial={{ opacity: 0, x: -30, rotateY: -90 }}
                animate={isVisible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ duration: 1, delay: 0.6, ease: "backOut" }}
              >
                Avanish
              </motion.span>
              <motion.span 
                className="text-sky-400 inline-block font-['Actor']"
                initial={{ opacity: 0, x: 30, rotateY: 90 }}
                animate={isVisible ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ duration: 1, delay: 0.8, ease: "backOut" }}
              >
                Kumar
              </motion.span>
            </motion.h1>
            
            <motion.h2
              className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-300 mb-4 sm:mb-6 min-h-[2rem] sm:min-h-[2.5rem] lg:min-h-[3rem] font-['Goldman'] py-[10px] text-[calc(1rem+5px)] sm:text-[calc(1.5rem+5px)] lg:text-[calc(1.875rem+5px)]"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {typewriterText}
              <span className="animate-pulse text-white">|</span>
            </motion.h2>
            
            <motion.p
              className="text-base sm:text-lg text-gray-400 mb-6 sm:mb-8 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Creating scalable web apps, engaging games and innovative tech solutions. 
              Passionate about exploring new technologies and AI tools to develop impactful real-world projects.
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
            className="flex justify-center items-center relative h-full"
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: "backOut" }}
          >
            <motion.div
              className="relative flex justify-center items-center"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Futuristic profile frame with neon blue glow */}
              <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-sky-400/5 blur-xl"></div>
              <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-sky-400/10 blur-lg"></div>
              <div className="absolute w-[calc(100%+20px)] h-[calc(100%+20px)] rounded-full bg-sky-400/20 blur-md"></div>
              <div className="absolute w-[calc(100%+30px)] h-[calc(100%+30px)] rounded-full bg-sky-400/15 blur-2xl animate-pulse"></div>
              
              {/* Outer ring with gradient */}
              <div className="absolute w-[calc(100%+8px)] h-[calc(100%+8px)] rounded-full bg-gradient-to-r from-sky-400 to-sky-300 opacity-70 z-[5]"></div>
              
              {/* Inner frame with shadow */}
              <div className="absolute w-[calc(100%+4px)] h-[calc(100%+4px)] rounded-full bg-gradient-to-br from-sky-400/50 to-transparent z-[6] shadow-[0_0_15px_rgba(56,189,248,0.7)]"></div>
              
              <motion.img
                src="/attached_assets/ProfilePic.jpg"
                alt="Professional portrait of Avanish Kumar"
                className="rounded-full shadow-2xl w-64 h-64 md:w-80 md:h-80 object-cover object-center ring-2 ring-sky-400 relative z-10"
                loading="lazy"
                initial={{ rotateY: 15 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              
              {/* Floating tech icons */}
              {/* AI Brain Icon */}
              <motion.div
                className="absolute -top-8 right-8 w-12 h-12 flex items-center justify-center z-20"
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 10, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center shadow-[0_0_10px_rgba(56,189,248,0.5)] border border-sky-400/30">
                  <i className="fas fa-brain text-sky-400 text-xl"></i>
                </div>
              </motion.div>
              
              {/* Code Bracket Icon */}
              <motion.div
                className="absolute top-1/2 -right-16 w-12 h-12 flex items-center justify-center z-20"
                animate={{
                  x: [-5, 5, -5],
                  rotate: [0, -10, 0]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2
                }}
              >
                <div className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center shadow-[0_0_10px_rgba(56,189,248,0.5)] border border-sky-400/30">
                  <i className="fas fa-code text-sky-400 text-xl"></i>
                </div>
              </motion.div>
              
              {/* Game Controller Icon */}
              <motion.div
                className="absolute -bottom-8 left-8 w-12 h-12 flex items-center justify-center z-20"
                animate={{
                  y: [5, -5, 5],
                  rotate: [0, -10, 0]
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4
                }}
              >
                <div className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center shadow-[0_0_10px_rgba(56,189,248,0.5)] border border-sky-400/30">
                  <i className="fas fa-gamepad text-sky-400 text-xl"></i>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
