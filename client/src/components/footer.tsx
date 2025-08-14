import { motion } from "framer-motion";

export default function Footer() {
  const socialLinks = [
    { href: "https://www.linkedin.com/in/avanish-kumar-52a00b328/", icon: "fab fa-linkedin", label: "LinkedIn" },
    { href: "https://github.com/SupremeX15", icon: "fab fa-github", label: "GitHub" },
    { href: "#", icon: "fab fa-twitter", label: "Twitter" },
    { href: "https://www.instagram.com/wiz.avanish/?igsh=bHdydHFjY3lwejRx#", icon: "fab fa-instagram", label: "Instagram" }
  ];

  return (
    <footer className="bg-black dark:bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <motion.div
            className="text-2xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="portfolio-text-gradient">Avanish Kumar</span>
          </motion.div>
          
          <motion.p
            className="text-gray-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Crafting digital experiences with passion and precision
          </motion.p>

          <motion.div
            className="flex justify-center space-x-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label={link.label}
              >
                <i className={`${link.icon} text-xl`}></i>
              </a>
            ))}
          </motion.div>

          <motion.div
            className="border-t border-gray-800 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500">
              © {new Date().getFullYear()} Avanish Kumar. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
