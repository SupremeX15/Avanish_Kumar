import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const skills = {
    ai_tech: ["AI Agents", "GitHub Copilot", "Python", "C++"],
    development: ["Java", "Kotlin", "Android SDK", "Django", "Flask"],
    cloud_data: ["Azure", "AWS", "SQL", "NoSQL", "Microservices"]
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-muted/50 relative"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Background Image */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Modern workspace with development setup"
              className="rounded-xl shadow-lg w-full h-auto"
              loading="lazy"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Game & Web Developer passionate about building interactive worlds and high-performing web applications. With skills spanning from game mechanics and 3D environments to responsive web design and modern frameworks, I focus on creating digital experiences that are both functional and visually engaging. My work blends creativity with technical precision, ensuring every project leaves a lasting impact.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Beyond coding, I actively participate in hackathons, collaborative projects, and tech communities. I enjoy sharing knowledge, exploring emerging technologies. For me, every project is an opportunity to learn, grow, and craft something remarkable.
            </p>

            {/* Skills */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
              <div className="bg-card p-4 rounded-lg shadow">
                <h4 className="font-semibold mb-2">AI & Tech</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.ai_tech.map((skill: string) => (
                    <span
                      key={skill}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-card p-4 rounded-lg shadow">
                <h4 className="font-semibold mb-2">Development</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.development.map((skill: string) => (
                    <span
                      key={skill}
                      className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-card p-4 rounded-lg shadow">
                <h4 className="font-semibold mb-2">Cloud & Data</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.cloud_data.map((skill: string) => (
                    <span
                      key={skill}
                      className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Button
              onClick={() => handleNavClick("#contact")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Let's Work Together
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
