import { motion } from "framer-motion";
import { Mail, Linkedin, Github, ExternalLink } from "lucide-react";

interface FooterProps {
  email: string;
  linkedin: string;
  github: string;
  resumeUrl?: string;
}

export function Footer({
  email,
  linkedin,
  github,
  resumeUrl,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Mail,
      href: `mailto:${email}`,
      label: "Email",
      color: "hover:text-primary",
    },
    {
      icon: Linkedin,
      href: linkedin,
      label: "LinkedIn",
      color: "hover:text-primary",
    },
    {
      icon: Github,
      href: github,
      label: "GitHub",
      color: "hover:text-accent",
    },
  ];

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="container py-12 md:py-16">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-foreground mb-3">
              Gokul R
            </h3>
            <p className="text-sm text-muted-foreground">
              Data Analyst & AI/ML Engineer transforming complex data into
              actionable business decisions.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-foreground mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#projects"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#achievements"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Achievements
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-foreground mb-3">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`p-3 rounded-lg glass-card transition-all ${link.color}`}
                    title={link.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
              {resumeUrl && (
                <motion.a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-3 rounded-lg glass-card hover:text-accent transition-all"
                  title="Resume"
                >
                  <ExternalLink size={20} />
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Gokul R. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/70 text-center">
              Handcrafted with care • Designed for excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
