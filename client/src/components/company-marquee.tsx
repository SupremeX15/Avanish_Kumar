import { motion } from "framer-motion";

export default function CompanyMarquee() {
  const companies = [
    { name: "Microsoft", logo: "🏢" },
    { name: "StackGuardian", logo: "🛡️" },
    { name: "Educative", logo: "📚" },
    { name: "Google", logo: "🌐" },
    { name: "Azure", logo: "☁️" },
    { name: "AWS", logo: "🔧" },
    { name: "PyCon", logo: "🐍" },
    { name: "GitHub", logo: "🐱" },
  ];

  // Duplicate companies array for seamless loop
  const duplicatedCompanies = [...companies, ...companies];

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
            Places I have worked in the past
          </h3>
        </motion.div>
        
        <div className="relative">
          {/* Gradient overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10"></div>
          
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
            {duplicatedCompanies.map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                className="flex items-center space-x-4 bg-card px-6 py-4 rounded-lg shadow-sm hover:shadow-md transition-shadow whitespace-nowrap min-w-fit"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-3xl">{company.logo}</span>
                <span className="text-lg font-semibold text-foreground">
                  {company.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}