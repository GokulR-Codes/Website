import { Header } from "@/components/premium/Header";
import { HeroSection } from "@/components/premium/HeroSection";
import { ProjectCard } from "@/components/premium/ProjectCard";
import { SkillChip } from "@/components/premium/SkillChip";
import { AchievementTimeline } from "@/components/premium/AchievementTimeline";
import { MetricCounter } from "@/components/premium/MetricCounter";
import { Footer } from "@/components/premium/Footer";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BarChart3,
  Brain,
  Zap,
  Shield,
  Cloud,
  GitBranch,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const HERO_BG = "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)";

export default function Home() {
  const projects = [
    {
      title: "Emergency Response Optimization (SafeRoute AI)",
      description:
        "AI-powered geospatial platform optimizing emergency evacuation routes with real-time traffic and risk data integration. Shortlisted for funding in 2026.",
      tags: ["Python", "SQL", "MongoDB", "Geospatial", "ML"],
      metrics: [
        { label: "Accuracy", value: "78%" },
        { label: "Records", value: "500K+" },
        { label: "Delay Reduction", value: "15%" },
      ],
      links: {
        github: "https://github.com/GokulR-Codes",
      },
      status: "Funding 2026",
      statusColor: "from-emerald-500 to-teal-500",
    },
    {
      title: "ImmersiveEduXR – AI-Powered AR/VR Learning Platform",
      description:
        "AI-powered EdTech platform transforming traditional 2D educational content into interactive 3D AR/VR experiences. AICTE National-Level Competition Finalist.",
      tags: ["Python", "Three.js", "WebXR", "AI", "Streamlit"],
      metrics: [
        { label: "Engagement", value: "3D AR/VR" },
        { label: "Domains", value: "Multi" },
        { label: "Status", value: "MVP" },
      ],
      links: {
        github: "https://github.com/GokulR-Codes/ImmersiveEduXR",
      },
      status: "AICTE Finalist",
      statusColor: "from-purple-500 to-pink-500",
    },
    {
      title: "Food Waste Reduction & Compliance (Taumoeba Filter)",
      description:
        "Data-driven platform for food surplus identification and donor-recipient matching. National Hackathon Winner 2026.",
      tags: ["Python", "SQL", "MongoDB", "Analytics"],
      metrics: [
        { label: "Time Saved", value: "70%" },
        { label: "NGOs Served", value: "140+" },
        { label: "Efficiency", value: "4h→1.2h" },
      ],
      links: {
        github: "https://github.com/GokulR-Codes",
      },
      status: "Hackathon Winner",
      statusColor: "from-amber-500 to-orange-500",
    },
    {
      title: "Neurodevelopmental Health Risk Prediction",
      description:
        "Federated learning-based clinical decision support system for identifying at-risk cases. Currently under development with healthcare partners.",
      tags: ["Python", "TensorFlow", "Federated Learning", "Healthcare"],
      metrics: [
        { label: "Cases Identified", value: "200+" },
        { label: "Clinical Impact", value: "High" },
        { label: "Status", value: "Development" },
      ],
      links: {
        github: null,
      },
      status: "In Development",
      statusColor: "from-blue-500 to-cyan-500",
    },
  ];

  const skills = {
    "Programming & Languages": [
      { name: "Python", icon: Code2 },
      { name: "SQL", icon: Database },
      { name: "R", icon: Code2 },
    ],
    "Data Tools & BI": [
      { name: "Power BI", icon: BarChart3 },
      { name: "Tableau", icon: BarChart3 },
      { name: "Pandas", icon: Database },
      { name: "NumPy", icon: Code2 },
      { name: "Plotly", icon: BarChart3 },
    ],
    Databases: [
      { name: "MongoDB", icon: Database },
      { name: "PostgreSQL", icon: Database },
      { name: "Firebase", icon: Cloud },
    ],
    "ML & Analytics": [
      { name: "TensorFlow", icon: Brain },
      { name: "Scikit-learn", icon: Brain },
      { name: "EDA", icon: BarChart3 },
      { name: "Statistical Analysis", icon: BarChart3 },
    ],
    "Technologies": [
      { name: "Docker", icon: Cloud },
      { name: "Geospatial", icon: Shield },
      { name: "Federated Learning", icon: Brain },
      { name: "Git", icon: GitBranch },
      { name: "Streamlit", icon: Code2 },
    ],
  };

  const achievements = [
    {
      year: "2026",
      title: "SafeRoute AI Shortlisted for Funding",
      description:
        "Emergency response optimization platform recognized for innovation and market potential.",
      type: "milestone" as const,
    },
    {
      year: "2026",
      title: "National-Level Hackathon Winner",
      description:
        "Developed analytics-driven food waste reduction solution (Taumoeba Filter) recognized for data-driven approach to compliance and inventory optimization.",
      type: "award" as const,
    },
    {
      year: "2025",
      title: "Smart India Hackathon (SIH) Finalist",
      description:
        "Developed innovative technology solution addressing real-world social impact challenge.",
      type: "award" as const,
    },
    {
      year: "2024",
      title: "AICTE Competition Finalist",
      description:
        "ImmersiveEduXR recognized at national level for AI-powered EdTech innovation.",
      type: "award" as const,
    },
  ];

  const certifications = [
    { name: "Google Data Analytics Professional Certificate", issuer: "Google" },
    { name: "IBM Data Science Professional Certificate", issuer: "IBM" },
    { name: "Microsoft Azure Data Engineer Associate", issuer: "Microsoft" },
    { name: "Google Advanced Data Analytics Certificate", issuer: "Google" },
  ];

  const metrics = [
    { value: "500K+", label: "Geospatial Records Processed", suffix: "" },
    { value: "78-84%", label: "ML Model Accuracy", suffix: "" },
    { value: "140+", label: "NGOs Impacted", suffix: "" },
    { value: "200+", label: "Clinical Cases Identified", suffix: "" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header logo="GR" name="Gokul R" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: HERO_BG,
          }}
        >
          {/* Animated gradient orbs */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container relative z-10 max-w-5xl mx-auto px-4 py-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight mb-6">
              Transforming Complex
              <br />
              <span className="gradient-text">Data into Decisions</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-8 leading-relaxed"
          >
            Data Analyst & AI/ML Engineer specializing in production-ready analytics platforms. I build systems that drive measurable impact through rigorous data engineering, intelligent insights, and scalable solutions for real-world challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {[
              "Data Analytics",
              "Power BI & Tableau",
              "Machine Learning",
              "Python & SQL",
              "Geospatial Intelligence",
            ].map((specialty, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/30 backdrop-blur-sm cursor-pointer hover:bg-primary/20 transition-all"
              >
                {specialty}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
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
        </motion.div>

        {/* Scroll indicator */}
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

      {/* Metrics Section */}
      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              By The Numbers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quantified impact across data engineering, analytics, and AI/ML projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, idx) => (
              <MetricCounter
                key={idx}
                value={metric.value}
                label={metric.label}
                suffix={metric.suffix}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Production-ready analytics platforms driving real-world impact through data engineering and machine learning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/20 transition-all group"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.statusColor} text-white whitespace-nowrap`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {project.metrics.map((metric, midx) => (
                    <div
                      key={midx}
                      className="bg-primary/5 rounded-lg p-4 border border-primary/10"
                    >
                      <p className="text-sm text-muted-foreground mb-1">
                        {metric.label}
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tidx) => (
                    <span
                      key={tidx}
                      className="px-3 py-1 rounded-full text-sm bg-secondary text-secondary-foreground border border-secondary/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.links.github && (
                  <motion.a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold"
                  >
                    View on GitHub
                    <ExternalLink size={16} />
                  </motion.a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 bg-secondary/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Technical Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive skill set across data engineering, analytics, and AI/ML
            </p>
          </motion.div>

          <div className="space-y-12">
            {Object.entries(skills).map(([category, skillList], cidx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: cidx * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, idx) => (
                    <SkillChip key={idx} {...skill} index={idx} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Recognition & Awards
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Achievements and milestones in data analytics and AI innovation
            </p>
          </motion.div>

          <AchievementTimeline achievements={achievements} />
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 md:py-32 bg-secondary/5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Professional Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-xl p-6 hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      {cert.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32">
        <div className="container max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Interested in collaborating or discussing data analytics projects? I'd love to hear from you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:gokulrcys@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                Send Email
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/gokul-r-codes/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg glass-card font-semibold hover:border-primary/50 transition-all"
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="https://github.com/GokulR-Codes"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg glass-card font-semibold hover:border-accent/50 transition-all"
              >
                GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer
        email="gokulrcys@gmail.com"
        linkedin="https://www.linkedin.com/in/gokul-r-codes/"
        github="https://github.com/GokulR-Codes"
      />
    </div>
  );
}
