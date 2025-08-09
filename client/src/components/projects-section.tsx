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
      title: "AI Agent Framework",
      description: "Built from scratch AI Agent framework using Python and modern ML libraries. Features autonomous decision making, natural language processing, and scalable architecture.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Python", "AI", "Machine Learning"],
      category: "web",
      demoUrl: "https://github.com/AvanishKumar",
      codeUrl: "https://github.com/AvanishKumar"
    },
    {
      id: 2,
      title: "Android Learning Platform",
      description: "Comprehensive Android development learning platform with Kotlin examples, SDK tutorials, and hands-on projects for students.",
      image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Kotlin", "Android SDK", "Java"],
      category: "mobile",
      demoUrl: "#",
      codeUrl: "https://github.com/AvanishKumar"
    },
    {
      id: 3,
      title: "Microservices Architecture",
      description: "Scalable microservices architecture implementation with Django, Flask, and cloud deployment on Azure and AWS platforms.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["Django", "Flask", "Microservices"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/AvanishKumar"
    },
    {
      id: 4,
      title: "Coding Profiles Hub",
      description: "Centralized dashboard connecting all coding profiles and achievements across multiple competitive programming platforms.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500",
      tags: ["GitHub", "CodeChef", "LeetCode"],
      category: "web",
      demoUrl: "https://github.com/AvanishKumar",
      codeUrl: "https://github.com/AvanishKumar"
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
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
        </div>

        {/* Coding Profiles Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold mb-8">Coding Profiles</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
            {[
              { name: "GitHub", url: "https://github.com/AvanishKumar", color: "bg-gray-800 dark:bg-gray-700" },
              { name: "CodeChef", url: "#", color: "bg-yellow-600" },
              { name: "GeeksforGeeks", url: "#", color: "bg-green-600" },
              { name: "LeetCode", url: "#", color: "bg-orange-600" },
              { name: "StopStalk", url: "#", color: "bg-blue-600" }
            ].map((profile, index) => (
              <motion.a
                key={profile.name}
                href={profile.url}
                className={`${profile.color} text-white p-4 rounded-lg hover:opacity-80 transition-opacity text-center font-medium`}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                {profile.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
