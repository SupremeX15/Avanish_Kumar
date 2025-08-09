import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ExternalLink, Github } from "lucide-react";

type ProjectCategory = "all" | "web" | "mobile" | "ui";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: ProjectCategory;
  demoUrl: string;
  codeUrl: string;
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product management, and order processing.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["React", "Node.js", "MongoDB"],
      category: "web",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "React Native mobile application for productivity management with real-time synchronization, notifications, and team collaboration features.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["React Native", "Firebase", "Redux"],
      category: "mobile",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      description: "Real-time data visualization platform built with Vue.js and D3.js. Features interactive charts, custom filters, and export capabilities.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Vue.js", "D3.js", "TypeScript"],
      category: "web",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 4,
      title: "Social Media Platform",
      description: "Complete UI/UX design and frontend development for a modern social media platform with emphasis on user engagement and accessibility.",
      image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Figma", "React", "Tailwind"],
      category: "ui",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 5,
      title: "Corporate Website",
      description: "Professional corporate website with CMS integration, SEO optimization, and multilingual support for international business presence.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Next.js", "Strapi", "PostgreSQL"],
      category: "web",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "Health and fitness tracking application with workout plans, progress monitoring, and social features to motivate users towards their goals.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Flutter", "Firebase", "HealthKit"],
      category: "mobile",
      demoUrl: "#",
      codeUrl: "#"
    }
  ];

  const filters = [
    { key: "all" as ProjectCategory, label: "All" },
    { key: "web" as ProjectCategory, label: "Web Apps" },
    { key: "mobile" as ProjectCategory, label: "Mobile" },
    { key: "ui" as ProjectCategory, label: "UI/UX" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getTagColor = (tag: string) => {
    const colors = {
      "React": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      "Vue.js": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
      "Node.js": "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
      "TypeScript": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      "React Native": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
      "Firebase": "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
      "MongoDB": "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200",
      "D3.js": "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200",
      "Figma": "bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200",
      "Tailwind": "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200",
      "Next.js": "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200",
      "Flutter": "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
    };
    return colors[tag as keyof typeof colors] || "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200";
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground">A showcase of my latest work and creative solutions</p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex space-x-4 bg-muted p-2 rounded-lg">
            {filters.map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "ghost"}
                onClick={() => setActiveFilter(filter.key)}
                className="px-6 py-2 rounded-lg font-medium"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover-lift bg-card overflow-hidden shadow-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                    loading="lazy"
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs px-2 py-1 rounded ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <a
                        href={project.demoUrl}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors flex items-center"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </a>
                      <a
                        href={project.codeUrl}
                        className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
