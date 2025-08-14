import { motion } from "framer-motion";

export default function CompanyMarquee() {
  const skills = [
    { name: "Web Development", logo: "🌐" },
    { name: "Unreal Engine 5", logo: "🎮" },
    { name: "Cybersecurity", logo: "🔒" },
    { name: "CPP", logo: "🧮" },
    { name: "Game Development", logo: "🎮" },
    { name: "Generative AI", logo: "🤖" },
    { name: "GitHub", logo: "🐱" },
    { name: "Graphic Design", logo: "🎨" },
    { name: "UI/UX Design", logo: "📱" },
    { name: "Artificial Intelligence", logo: "🧠" },
  ];

  // Duplicate skills array for seamless loop
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-muted-foreground">
            My Skills & Technologies
          </h3>
        </motion.div>
        
        <div className="relative overflow-hidden">
          {/* Removed the gradient overlays that were causing the box issue */}
          
          <motion.div
            className="flex items-center space-x-12"
            animate={{
              x: [-1200, 0]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {duplicatedSkills.map((skill, index) => (
              <motion.div
                key={`${skill.name}-${index}`}
                className="flex items-center space-x-4 bg-card px-6 py-4 rounded-lg shadow-sm hover:shadow-md transition-shadow whitespace-nowrap min-w-fit"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-3xl">{skill.logo}</span>
                <span className="text-lg font-semibold text-foreground">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}