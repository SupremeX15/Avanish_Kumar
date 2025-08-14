import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ExternalLink, Github } from "lucide-react";

type ProjectCategory = "all" | "web" | "games" | "others";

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
      title: "Myntra Clone",
      description: "A full-stack e-commerce platform clone featuring product catalog, user authentication, shopping cart, and payment integration.",
      image: "/attached_assets/MyntraClone.jpg",
      tags: ["React", "Node.js", "MongoDB"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15"
    },
    {
      id: 2,
      title: "CyberWave",
      description: "A modern web application for cybersecurity monitoring and threat detection with real-time analytics and alert systems.",
      image: "/attached_assets/CyberWave.jpg",
      tags: ["React", "Node.js", "Cybersecurity"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15/3D-CyberWave"
    },
    {
      id: 3,
      title: "RGB Color Generator",
      description: "An interactive web tool for generating and exploring RGB color combinations with live preview and color palette management.",
      image: "/attached_assets/RGB-color-generator.png",
      tags: ["JavaScript", "CSS3", "HTML5"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15/RGB-Color-Generator"
    },
    {
      id: 4,
      title: "Internet Connection Checker",
      description: "A utility web application that monitors internet connectivity status and provides detailed network diagnostics and speed testing.",
      image: "/attached_assets/Internet-connection-cheaker.png",
      tags: ["JavaScript", "Network API", "Web APIs"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15/Internet-Connection-Checker"
    },
    {
      id: 5,
      title: "3D Pattern Generator",
      description: "An advanced web-based 3D pattern generator that creates intricate geometric designs and allows real-time customization.",
      image: "/attached_assets/3dPatternGenerator.jpg",
      tags: ["Three.js", "WebGL", "3D Graphics"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15/3D-Pattern-Generator"
    },
    {
      id: 6,
      title: "Calculator",
      description: "A simple yet functional calculator project with a clean interface, featuring basic arithmetic operations and a responsive design.",
      image: "/attached_assets/Calculator.jpg",
      tags: ["JavaScript", "HTML5", "CSS3"],
      category: "web",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15/Javascript"
    },
    {
      id: 7,
      title: "BitRush",
      description: "A futuristic game built with Unreal Engine featuring a golden humanoid figure exploring desert landscapes with cryptocurrency themes.",
      image: "/attached_assets/BitRush.jpg",
      tags: ["Unreal Engine", "Game Development", "3D Graphics"],
      category: "games",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15"
    },
    {
      id: 8,
      title: "Sparrow Island",
      description: "A stunning 3D sailing adventure game built with Unreal Engine featuring realistic wooden ships navigating through rocky islands and snow-capped mountains.",
      image: "/attached_assets/Sparrow Island.jpg",
      tags: ["Unreal Engine", "3D Graphics", "Sailing Game"],
      category: "games",
      demoUrl: "#",
      codeUrl: "https://github.com/SupremeX15"
    }
  ];

  const filters = [
    { key: "all" as ProjectCategory, label: "All" },
    { key: "web" as ProjectCategory, label: "Web Apps" },
    { key: "games" as ProjectCategory, label: "Games" },
    { key: "others" as ProjectCategory, label: "Others" }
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
                <div className="w-full h-64 overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6 group">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors duration-300">{project.title}</h3>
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
              { name: "GitHub", url: "https://github.com/SupremeX15", color: "bg-gray-800 dark:bg-gray-700" },
              { name: "CodeChef", url: "https://www.codechef.com/users/supremex15", color: "bg-yellow-600" },
              { name: "GeeksforGeeks", url: "#", color: "bg-green-600" },
              { name: "LeetCode", url: "https://leetcode.com/u/supremex15/", color: "bg-orange-600" },
              { name: "Codeforces", url: "https://codeforces.com/profile/supremex15", color: "bg-blue-600" }
            ].map((profile, index) => (
              <motion.a
                key={profile.name}
                href={profile.url}
                className={`${profile.color} text-white p-5 rounded-lg text-center font-medium transform transition-all duration-300 hover:scale-115 hover:shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.15 }}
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
