import { motion, easeOut } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

interface HeroSectionProps {
  backgroundImage: string;
  resumeUrl?: string;
}

export function HeroSection({ backgroundImage, resumeUrl }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
        ease: easeOut,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10 max-w-6xl mx-auto px-4 py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
        {/* Main Headline */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight mb-4">
            Transforming Complex
            <br />
            <span className="gradient-text">Data into Decisions</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8"
        >
          Data Analyst & AI/ML Engineer. I build production-ready analytics
          platforms that drive real-world impact through rigorous data
          engineering and intelligent insights.
        </motion.p>

        {/* Key Specialties */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-3 mb-10"
        >
          {[
            "Data Analytics",
            "Power BI",
            "Machine Learning",
            "Python & SQL",
            "Geospatial Intelligence",
          ].map((specialty, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/30 backdrop-blur-sm"
            >
              {specialty}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
          >
            View Projects
            <ArrowRight size={20} />
          </motion.a>

          {resumeUrl && (
            <motion.a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass-card font-semibold hover:border-primary/50 transition-all"
            >
              <Download size={20} />
              Download Resume
            </motion.a>
          )}

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass-card font-semibold hover:border-accent/50 transition-all"
          >
            Get in Touch
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
          </div>

          {/* Profile Photo */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex justify-center items-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
              <img
                src="/manus-storage/gokul-profile-clean_aafed578.png"
                alt="Gokul R"
                className="relative w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
