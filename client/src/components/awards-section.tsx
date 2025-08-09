import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Trophy, Medal, Star, Award, GraduationCap, GitBranch } from "lucide-react";

interface Award {
  id: number;
  title: string;
  organization: string;
  year: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface Stat {
  id: number;
  label: string;
  value: number;
  color: string;
}

export default function AwardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef);
  const [animatedStats, setAnimatedStats] = useState<Record<number, number>>({});

  const stats: Stat[] = [
    { id: 1, label: "Projects Completed", value: 50, color: "text-blue-600 dark:text-blue-400" },
    { id: 2, label: "Awards Won", value: 15, color: "text-green-600 dark:text-green-400" },
    { id: 3, label: "Happy Clients", value: 100, color: "text-purple-600 dark:text-purple-400" },
    { id: 4, label: "Years Experience", value: 5, color: "text-red-600 dark:text-red-400" }
  ];

  const awards: Award[] = [
    {
      id: 1,
      title: "Best Developer Award",
      organization: "TechCorp Solutions - 2023",
      year: "2023",
      description: "Recognized for outstanding performance and innovative solutions in enterprise development.",
      icon: <Trophy className="w-6 h-6 text-white" />,
      color: "bg-yellow-500"
    },
    {
      id: 2,
      title: "Innovation Excellence",
      organization: "Digital Innovations Ltd - 2022",
      year: "2022", 
      description: "Awarded for implementing cutting-edge solutions that improved client satisfaction by 40%.",
      icon: <Medal className="w-6 h-6 text-white" />,
      color: "bg-blue-500"
    },
    {
      id: 3,
      title: "Rising Star Developer",
      organization: "StartupTech Inc - 2020",
      year: "2020",
      description: "Recognized as the most promising developer for exceptional growth and contribution.",
      icon: <Star className="w-6 h-6 text-white" />,
      color: "bg-green-500"
    },
    {
      id: 4,
      title: "AWS Certified",
      organization: "Amazon Web Services - 2023",
      year: "2023",
      description: "Solutions Architect Associate certification for cloud infrastructure expertise.",
      icon: <Award className="w-6 h-6 text-white" />,
      color: "bg-red-500"
    },
    {
      id: 5,
      title: "Google Cloud Certified",
      organization: "Google Cloud Platform - 2022",
      year: "2022",
      description: "Professional Cloud Developer certification for modern cloud applications.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      color: "bg-purple-500"
    },
    {
      id: 6,
      title: "Open Source Contributor",
      organization: "GitHub - 2019-Present",
      year: "Present",
      description: "Active contributor to popular open-source projects with 1000+ stars earned.",
      icon: <GitBranch className="w-6 h-6 text-white" />,
      color: "bg-indigo-500"
    }
  ];

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat) => {
        let current = 0;
        const increment = stat.value / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            current = stat.value;
            clearInterval(timer);
          }
          setAnimatedStats(prev => ({ ...prev, [stat.id]: Math.ceil(current) }));
        }, 50);
      });
    }
  }, [isVisible]);

  return (
    <section
      id="awards"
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
          <h2 className="text-4xl font-bold mb-4">Awards & Achievements</h2>
          <p className="text-xl text-muted-foreground">Recognition for excellence and innovation</p>
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                {animatedStats[stat.id] || 0}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
            >
              <Card className="hover-lift text-center">
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 ${award.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    {award.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{award.title}</h3>
                  <p className="text-muted-foreground mb-2">{award.organization}</p>
                  <p className="text-sm text-muted-foreground">
                    {award.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
