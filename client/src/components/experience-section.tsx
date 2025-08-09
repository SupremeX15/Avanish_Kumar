import { useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Code, Laptop, Smartphone } from "lucide-react";

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  icon: React.ReactNode;
  color: string;
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);

  const experiences: Experience[] = [
    {
      id: 1,
      title: "💻 Software Engineer 2",
      company: "Microsoft",
      period: "March 2024 - Present",
      description: "Improved First Login Boot Performance 35-40%, Shipped App Boot Infrastructure for enhanced user experience.",
      technologies: ["C++", "Azure", "Performance Optimization"],
      icon: <Code className="w-6 h-6 text-white" />,
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "⚡ Software Engineer",
      company: "Microsoft",
      period: "July 2021 - March 2024",
      description: "Enhanced Sign-In experience for 100M+ users, Led comprehensive rebranding effort across multiple platforms.",
      technologies: ["Java", "Azure", "Microservices"],
      icon: <Laptop className="w-6 h-6 text-white" />,
      color: "bg-green-500"
    },
    {
      id: 3,
      title: "🔧 Backend Intern",
      company: "StackGuardian",
      period: "Aug 2020 - April 2021",
      description: "Led Architecture Design for scalable backend systems, Built robust Microservices infrastructure.",
      technologies: ["Python", "Django", "AWS"],
      icon: <Smartphone className="w-6 h-6 text-white" />,
      color: "bg-purple-500"
    },
    {
      id: 4,
      title: "🎓 Educator & Mentor",
      company: "Multiple Organizations",
      period: "2020 - Present",
      description: "Educative Educator, Microsoft Intern Mentor, Google Code-in Mentor. Helping students break into tech careers.",
      technologies: ["Teaching", "Mentoring", "Content Creation"],
      icon: <Code className="w-6 h-6 text-white" />,
      color: "bg-red-500"
    }
  ];

  const getTechColor = (tech: string) => {
    const colors = {
      "React": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      "Vue.js": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
      "Node.js": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
      "AWS": "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200",
      "Laravel": "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
      "MySQL": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      "Sass": "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200",
      "Figma": "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
    };
    return colors[tech as keyof typeof colors] || "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200";
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 bg-muted/50"
    >
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-xl text-muted-foreground">My journey through the tech industry</p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-border"></div>

            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                className={`flex items-center mb-12 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
              >
                {/* Icon */}
                <div
                  className={`flex-shrink-0 w-16 h-16 ${experience.color} rounded-full flex items-center justify-center relative z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2`}
                >
                  {experience.icon}
                </div>

                {/* Content */}
                <Card className="ml-8 md:ml-0 md:w-5/12 hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{experience.title}</h3>
                      <span className="text-sm text-muted-foreground">
                        {experience.period}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      {experience.company}
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      {experience.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs px-2 py-1 rounded ${getTechColor(tech)}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
