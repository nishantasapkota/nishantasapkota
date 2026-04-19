import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Github, Linkedin, Mail, Phone, MapPin, Code2, Briefcase, GraduationCap, Clock, Zap, Copy, ArrowUpRight, Sparkles, Building2, Calendar, CheckCircle2, Award, School, Star, Rocket, Target, Lightbulb, FolderGit2, Users, Lock, Eye } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import portfolioData from "@/data/portfolio.json";

/**
 * Design Philosophy: Modern Dark Minimalism with Cyan Accents
 * - Dark navy background (#0A0E27) with cyan (#00D9FF) accent colors
 * - Asymmetric layouts with generous whitespace
 * - Smooth animations and micro-interactions
 * - Typography hierarchy: bold display fonts for headings, clean sans-serif for body
 */

const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const sectionViewport = { once: true, amount: 0.2 };

function CharacterReveal({ text, delay = 0, className = "", style = {} }: { text: string; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={className} style={style}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(8px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.4, delay: delay + i * 0.03, ease: "easeOut" }}
          style={{ display: "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

function TiltCard({ children, className = "" }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["8deg", "-8deg"]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-8deg", "8deg"]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div style={{ transform: "translateZ(20px)" }}>{children}</div>
    </motion.div>
  );
}

function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ x: number; y: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />
    </div>
  );
}

// New Animated Navigation Link Component
function NavLink({ href, children, delay = 0 }: { href: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.a
      href={href}
      className="group relative inline-block overflow-hidden h-5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="flex flex-col transition-transform duration-300 ease-out transform group-hover:-translate-y-1/2">
        <span className="text-sm text-muted-foreground">{children}</span>
        <span className="text-sm text-accent">{children}</span>
      </div>
    </motion.a>
  );
}

// New Hero Profile Card Component
function HeroProfileCard() {
  const [copied, setCopied] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Laravel",
    "PostgreSQL",
    "Docker",
    "AWS",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 2.0, ease: "easeOut" }}
      className="relative w-full max-w-md"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/30 via-purple-500/20 to-accent/30 opacity-40 blur-3xl" />
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br from-accent/30 to-purple-500/20 opacity-30 blur-3xl"
        />
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-gradient-to-tr from-accent/30 to-cyan-500/20 opacity-30 blur-3xl"
        />
      </div>

      <Card className="relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-card/95 via-card/98 to-background/95 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:shadow-[0_20px_70px_-15px_rgba(34,211,238,0.2)]">
        {/* Top Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-purple-500 to-accent" />

        {/* Hover Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500 hover:opacity-100" />

        <CardContent className="relative p-8">
          {/* Status Bar */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center h-3 w-3">
                <span className="absolute h-3 w-3 rounded-full bg-accent animate-pulse" />
                <span className="absolute h-3 w-3 rounded-full bg-accent animate-ping" />
              </div>
              <span className="text-sm font-medium text-accent">Available for work</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-mono">
                {new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
              </span>
            </div>
          </div>

          {/* Profile Header */}
          <div className="mb-6 flex flex-col sm:flex-row items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent to-purple-500 blur-md opacity-60" />
              <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-accent/30 shadow-xl bg-accent/10 flex items-center justify-center">
                <span className="text-3xl font-bold text-accent">{portfolioData.profile.name.charAt(0)}</span>
              </div>
            </motion.div>

            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-2xl font-bold text-foreground">
                {portfolioData.profile.name}
              </h3>
              <p className="text-accent font-medium">Full Stack Developer</p>
              <p className="text-sm text-muted-foreground mt-1">
                {portfolioData.profile.address}
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-6 flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent backdrop-blur-sm border border-accent/20 hover:border-accent/50 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mb-6 grid grid-cols-3 gap-4 border-y border-border py-4">
            <div className="text-center">
              <span className="block text-xl font-bold text-foreground">{portfolioData.stats.yearsOfExperience}+</span>
              <span className="text-xs text-muted-foreground">Years Exp</span>
            </div>
            <div className="text-center border-x border-border">
              <span className="block text-xl font-bold text-foreground">10+</span>
              <span className="text-xs text-muted-foreground">Projects</span>
            </div>
            <div className="text-center">
              <span className="block text-xl font-bold text-foreground">{portfolioData.skills.length}+</span>
              <span className="text-xs text-muted-foreground">Tech Stack</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onHoverStart={() => setHoveredButton("hire")}
              onHoverEnd={() => setHoveredButton(null)}
            >
              <Button className="relative h-12 w-full overflow-hidden rounded-xl bg-accent text-accent-foreground font-semibold shadow-lg transition-all hover:shadow-xl hover:bg-accent/90">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4" />
                  Hire Me
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <AnimatePresence>
                  {hoveredButton === "hire" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white/20"
                    />
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="h-12 w-full rounded-xl border-accent/30 bg-accent/5 font-semibold text-accent backdrop-blur-sm transition-all hover:bg-accent/10 hover:border-accent/50"
              >
                <Mail className="mr-2 h-4 w-4" />
                {copied ? "Copied!" : "Copy Email"}
              </Button>
            </motion.div>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {[
              { icon: Github, label: "GitHub", href: portfolioData.profile.github },
              { icon: Linkedin, label: "LinkedIn", href: portfolioData.profile.linkedin },
              { icon: Mail, label: "Email", href: `mailto:${portfolioData.profile.email}` },
            ].map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-accent/10 p-3 text-accent backdrop-blur-sm transition-all hover:bg-accent/20 hover:text-accent border border-accent/20"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>

          {/* Bottom Glow Animation */}
          <motion.div
            className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-accent/20 to-purple-500/20 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pageBeamProgress, setPageBeamProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
      setPageBeamProgress(Math.min(Math.max(progress, 0), 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Progress Beam */}
      <div className="fixed left-0 top-24 bottom-10 z-40 w-4 pointer-events-none">
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-accent/10 via-accent/30 to-accent/10"></div>
        <div
          className="absolute left-0 w-1 rounded-full bg-gradient-to-b from-accent/10 via-accent to-accent/20 shadow-[0_0_20px_rgba(34,211,238,0.55)] transition-[top] duration-150 ease-out"
          style={{
            top: `calc(${pageBeamProgress * 100}% - 3.5rem)`,
            height: "7rem",
          }}
        />
      </div>

      {/* New Glassmorphism Navigation */}
      <motion.header
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl transition-all duration-300 ${
          isScrolled ? "top-4" : "top-6"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <nav
          className={`flex items-center justify-between px-6 py-3 rounded-full border border-border/50 backdrop-blur-xl transition-all duration-300 ${
            isScrolled
              ? "bg-background/90 shadow-lg shadow-accent/5"
              : "bg-background/60"
          }`}
        >
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
              <span className="text-sm font-bold text-accent-foreground">NS</span>
            </div>
          </motion.div>

          {/* Nav Links */}
          <div className="hidden sm:flex items-center gap-6">
            {[
              { label: "About", href: "#about" },
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" },
              { label: "Contact", href: "#contact" },
            ].map((item, i) => (
              <NavLink key={item.label} href={item.href} delay={0.1 * i + 0.3}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              className="hidden sm:flex h-9 px-4 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-medium"
              asChild
            >
              <a href={`mailto:${portfolioData.profile.email}`}>
                <Mail className="h-4 w-4 mr-2" />
                Let&apos;s Talk
              </a>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button className="sm:hidden flex items-center justify-center w-8 h-8 text-muted-foreground">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <AnimatedBackground />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 w-fit">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-accent"
                />
                <span className="text-xs text-accent font-medium">Available for Work</span>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4 text-foreground">
                  Hey, I&apos;m <CharacterReveal text={portfolioData.profile.name} delay={0.2} className="text-accent font-bold whitespace-nowrap" />
                </h1>
                <motion.div
                  className="w-12 h-1 bg-gradient-to-r from-accent to-transparent mb-6"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  style={{ transformOrigin: "left" }}
                />
              </motion.div>

              <motion.div variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
                <CharacterReveal text="Full Stack Developer" delay={0.6} className="text-foreground font-semibold" />{" "}
                with <CharacterReveal text={`${portfolioData.stats.yearsOfExperience}+ years`} delay={0.9} className="text-accent font-semibold" />{" "}
                of experience building scalable web applications. Specialized in <CharacterReveal text="Laravel, React & Vue" delay={1.2} className="text-accent font-semibold" />{" "}
                — from API architecture and database design to frontend engineering and production deployment.
              </motion.div>

              <motion.p variants={fadeInUp} className="text-base text-muted-foreground italic border-l-2 border-accent pl-4" transition={{ delay: 1.5 }}>
                &quot;Behind every day is a story—and mine starts with curiosity.&quot;
              </motion.p>

              <motion.div variants={fadeInUp} transition={{ delay: 1.8 }} className="flex gap-4 pt-4">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 rounded-full px-6">
                  <a href={`mailto:${portfolioData.profile.email}`} className="flex items-center gap-2">
                    <Mail size={18} />
                    Get in Touch
                  </a>
                </Button>
                <Button variant="outline" className="border-accent/30 hover:bg-accent/10 gap-2 rounded-full px-6">
                  <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github size={18} />
                    GitHub
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Content - New Profile Card */}
            <div className="flex justify-center lg:justify-end min-h-[500px] lg:min-h-0">
              <HeroProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <motion.section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        {/* Background Decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 rounded-full bg-accent/5 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="flex flex-col items-center mb-16" variants={fadeInUp}>
            <motion.span
              className="text-accent font-medium mb-3 flex items-center gap-2 text-sm tracking-wider uppercase"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Zap className="w-4 h-4" />
              Discover My Story
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">About Me</h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Story & Stats */}
            <motion.div className="space-y-8" variants={staggerContainer}>
              {/* Personal Story */}
              <motion.div variants={fadeInUp} className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/50 via-accent to-accent/50 rounded-full" />
                <p className="text-lg text-muted-foreground leading-relaxed pl-6">
                  {portfolioData.careerObjective}
                </p>
              </motion.div>

              {/* Animated Stats */}
              <motion.div variants={fadeInUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Briefcase, value: portfolioData.stats.yearsOfExperience, suffix: "+", label: "Years Exp" },
                  { icon: Code2, value: 10, suffix: "+", label: "Projects" },
                  { icon: GraduationCap, value: portfolioData.skills.reduce((acc, s) => acc + s.items.length, 0), suffix: "+", label: "Skills" },
                  { icon: Zap, value: 98, suffix: "%", label: "Success Rate" },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4 text-center group hover:border-accent/30 transition-all duration-300"
                    whileHover={{ y: -5, scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <motion.div
                      className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-accent/20 transition-colors"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <stat.icon className="w-5 h-5 text-accent" />
                    </motion.div>
                    <div className="text-2xl font-bold text-foreground">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Skill Bars */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-accent" />
                  Core Expertise
                </h3>
                {[
                  { name: "Frontend Development", level: 95 },
                  { name: "Backend Architecture", level: 90 },
                  { name: "Database Design", level: 85 },
                  { name: "DevOps & Cloud", level: 80 },
                  { name: "UI/UX Implementation", level: 88 },
                ].map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-border/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-accent/80 to-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + idx * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column - Visual & Skills Tags */}
            <motion.div className="space-y-8" variants={staggerContainer}>
              {/* Code/Terminal Style Card */}
              <motion.div
                variants={fadeInUp}
                className="relative bg-card/80 backdrop-blur-xl border border-border rounded-2xl overflow-hidden"
              >
                {/* Terminal Header */}
                <div className="bg-border/30 px-4 py-3 flex items-center gap-2 border-b border-border">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 text-center text-xs text-muted-foreground font-mono">
                    ~/developer/profile
                  </div>
                </div>
                
                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm space-y-3">
                  <div className="flex gap-2">
                    <span className="text-accent">$</span>
                    <span className="text-muted-foreground">whoami</span>
                  </div>
                  <div className="text-foreground pl-4">
                    {portfolioData.profile.name}
                  </div>
                  
                  <div className="flex gap-2">
                    <span className="text-accent">$</span>
                    <span className="text-muted-foreground">location</span>
                  </div>
                  <div className="text-foreground pl-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    {portfolioData.profile.address}
                  </div>
                  
                  <div className="flex gap-2">
                    <span className="text-accent">$</span>
                    <span className="text-muted-foreground">contact</span>
                  </div>
                  <div className="text-foreground pl-4 space-y-1">
                    <div className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer">
                      <Mail className="w-4 h-4" />
                      {portfolioData.profile.email}
                    </div>
                    <div className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer">
                      <Phone className="w-4 h-4" />
                      {portfolioData.profile.phone}
                    </div>
                  </div>
                  
                  <motion.div
                    className="flex gap-2 mt-4"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <span className="text-accent">$</span>
                    <span className="w-2 h-4 bg-accent" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Skill Cloud */}
              <motion.div variants={fadeInUp}>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.skills.flatMap(s => s.items).map((skill, idx) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-sm text-accent hover:bg-accent/20 hover:border-accent/40 transition-all duration-300 cursor-default"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.03 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div variants={fadeInUp} className="flex gap-3">
                <motion.a
                  href={portfolioData.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="w-full border-accent/30 hover:bg-accent/10 gap-2 rounded-xl">
                    <Github className="w-4 h-4" />
                    GitHub
                  </Button>
                </motion.a>
                <motion.a
                  href={portfolioData.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="outline" className="w-full border-accent/30 hover:bg-accent/10 gap-2 rounded-xl">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </Button>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <motion.span
              className="text-accent font-medium mb-3 flex items-center justify-center gap-2 text-sm tracking-wider uppercase"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Briefcase className="w-4 h-4" />
              Career Journey
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h2>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          {/* Timeline Container */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" />
            <motion.div
              className="absolute left-4 md:left-8 top-0 w-px bg-gradient-to-b from-accent via-accent to-accent/30 origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />

            {/* Experience Items */}
            <div className="space-y-12">
              {portfolioData.experience.map((job, idx) => (
                <motion.div
                  key={idx}
                  className="relative pl-12 md:pl-20"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                >
                  {/* Timeline Node */}
                  <motion.div
                    className="absolute left-2 md:left-6 top-2 w-5 h-5 rounded-full bg-background border-2 border-accent shadow-[0_0_12px_rgba(34,211,238,0.5)] z-10"
                    whileHover={{ scale: 1.2, boxShadow: "0 0 20px rgba(34,211,238,0.8)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute inset-0.5 rounded-full bg-accent animate-pulse" />
                  </motion.div>

                  {/* Experience Card */}
                  <motion.div
                    className="group relative bg-card/60 backdrop-blur-sm border border-border rounded-2xl p-6 md:p-8 hover:border-accent/30 transition-all duration-300 hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.15)]"
                    whileHover={{ y: -4 }}
                  >
                    {/* Card Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                          <motion.h3
                            className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-300"
                          >
                            {job.position}
                          </motion.h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Building2 className="w-4 h-4 text-muted-foreground" />
                            <span className="text-lg text-muted-foreground">{job.company}</span>
                          </div>
                        </div>

                        {/* Duration Badge */}
                        <motion.div
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Calendar className="w-4 h-4" />
                          {job.duration}
                        </motion.div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2 text-xs text-muted-foreground">
                          <span>Experience Level</span>
                          <span>{100 - idx * 15}%</span>
                        </div>
                        <div className="h-1.5 bg-border rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-accent/80 to-accent rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${100 - idx * 15}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                          />
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <ul className="space-y-3">
                        {job.responsibilities.map((resp, i) => (
                          <motion.li
                            key={i}
                            className="flex gap-3 text-muted-foreground group/item"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                          >
                            <motion.span
                              className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center mt-0.5"
                              whileHover={{ scale: 1.2, backgroundColor: "rgba(34, 211, 238, 0.3)" }}
                            >
                              <CheckCircle2 className="w-3 h-3 text-accent" />
                            </motion.span>
                            <span className="leading-relaxed group-hover/item:text-foreground transition-colors">
                              {resp}
                            </span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Tech Tags - Sample */}
                      <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-2">
                        {["React", "Node.js", "PostgreSQL", "AWS"].slice(0, 3 + idx).map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs bg-accent/5 text-accent/70 rounded-full border border-accent/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Timeline End Node */}
            <motion.div
              className="absolute left-4 md:left-8 -bottom-4 w-5 h-5 rounded-full bg-accent shadow-[0_0_20px_rgba(34,211,238,0.6)]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: portfolioData.experience.length * 0.15 + 0.5, type: "spring" }}
            />
          </div>
        </div>
      </motion.section>

      {/* Education Section */}
      <motion.section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <motion.span
              className="text-accent font-medium mb-3 flex items-center justify-center gap-2 text-sm tracking-wider uppercase"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GraduationCap className="w-4 h-4" />
              Academic Background
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Education</h2>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          {/* Featured Education Card */}
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={idx}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Main Card */}
              <motion.div
                className="group relative bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-border rounded-3xl overflow-hidden hover:border-accent/30 transition-all duration-500 hover:shadow-[0_30px_80px_-20px_rgba(34,211,238,0.2)]"
                whileHover={{ y: -8 }}
              >
                {/* Top Gradient Bar */}
                <div className="h-2 bg-gradient-to-r from-accent via-purple-500 to-accent" />

                {/* Card Content */}
                <div className="p-8 md:p-12">
                  {/* Header with Badge */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
                    <div className="flex items-start gap-4">
                      <motion.div
                        className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0"
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Award className="w-8 h-8 text-accent" />
                      </motion.div>
                      <div>
                        <motion.span
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Calendar className="w-4 h-4" />
                          {edu.year}
                        </motion.span>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                          {edu.degree}
                        </h3>
                      </div>
                    </div>

                    <motion.div
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10"
                      whileHover={{ scale: 1.05 }}
                    >
                      <School className="w-5 h-5 text-accent" />
                      <span className="text-accent font-semibold">{edu.institution}</span>
                    </motion.div>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: "University", value: edu.university, icon: Building2 },
                      { label: "Major", value: edu.major, icon: Code2 },
                      { label: "GPA", value: edu.gpa, icon: Award },
                      { label: "Status", value: "Completed", icon: CheckCircle2, isStatus: true },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        className="bg-background/50 backdrop-blur-sm rounded-xl p-4 border border-border/50 hover:border-accent/20 transition-all duration-300 group/item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <item.icon className="w-4 h-4 text-accent" />
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</span>
                        </div>
                        <p className="font-semibold text-foreground">
                          {item.isStatus ? (
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                              {item.value}
                            </span>
                          ) : (
                            item.value
                          )}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Final Project Highlight */}
                  <motion.div
                    className="relative bg-accent/5 border border-accent/10 rounded-xl p-6 overflow-hidden"
                    whileHover={{ borderColor: "rgba(34, 211, 238, 0.3)" }}
                  >
                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent" />

                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-accent" />
                        <span className="text-sm font-semibold text-accent uppercase tracking-wider">Final Project</span>
                      </div>
                      <p className="text-lg text-foreground font-medium">{edu.finalProject}</p>
                    </div>
                  </motion.div>

                  {/* Bottom Progress */}
                  <div className="mt-8">
                    <div className="flex justify-between items-center mb-2 text-xs text-muted-foreground">
                      <span>Academic Progress</span>
                      <span>100% Complete</span>
                    </div>
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-accent to-accent/50 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Decorative Elements */}
                <motion.div
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-accent/10 blur-2xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-purple-500/10 blur-2xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Competencies Section */}
      <motion.section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
          <motion.div
            className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <motion.span
              className="text-accent font-medium mb-3 flex items-center justify-center gap-2 text-sm tracking-wider uppercase"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Star className="w-4 h-4" />
              What I Excel At
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Competencies</h2>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioData.competencies.map((comp, idx) => {
              const isLarge = idx === 0; // First card is larger
              const icons = [Rocket, Target, Lightbulb];
              const Icon = icons[idx % icons.length];

              return (
                <motion.div
                  key={idx}
                  className={`group relative ${isLarge ? 'md:col-span-1 lg:col-span-1' : ''}`}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <motion.div
                    className={`relative h-full min-h-[280px] bg-card/60 backdrop-blur-sm border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent/30 hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.15)] ${isLarge ? 'p-8' : 'p-6'}`}
                    whileHover={{ y: -6 }}
                  >
                    {/* Animated Background Pattern */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[length:20px_20px]" />
                    </div>

                    {/* Gradient Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10 h-full flex flex-col">
                      {/* Icon & Title Row */}
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          className={`${isLarge ? 'w-16 h-16' : 'w-12 h-12'} rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300`}
                          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                        >
                          <Icon className={`${isLarge ? 'w-8 h-8' : 'w-6 h-6'} text-accent`} />
                        </motion.div>

                        <motion.span
                          className="px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          initial={{ x: 10 }}
                          whileHover={{ x: 0 }}
                        >
                          Expert
                        </motion.span>
                      </div>

                      {/* Title */}
                      <h3 className={`${isLarge ? 'text-2xl' : 'text-lg'} font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300`}>
                        {comp.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-muted-foreground leading-relaxed ${isLarge ? 'text-base' : 'text-sm'} flex-grow`}>
                        {comp.description}
                      </p>

                      {/* Bottom Progress Indicator */}
                      <div className="mt-6">
                        <div className="flex justify-between items-center mb-2 text-xs text-muted-foreground">
                          <span>Proficiency</span>
                          <span className="text-accent font-medium">{95 - idx * 5}%</span>
                        </div>
                        <div className="h-1.5 bg-border/50 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-accent to-accent/50 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${95 - idx * 5}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                          />
                        </div>
                      </div>

                      {/* Hover Arrow */}
                      <motion.div
                        className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ArrowUpRight className="w-5 h-5 text-accent" />
                      </motion.div>
                    </div>

                    {/* Corner Decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Tech Stack Cloud */}
          <motion.div
            className="mt-12"
            variants={fadeInUp}
          >
            <h3 className="text-center text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
              Technologies & Programming Languages
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "JavaScript", color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
                { name: "TypeScript", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
                { name: "React", color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20" },
                { name: "Node.js", color: "bg-green-500/10 text-green-500 border-green-500/20" },
                { name: "Python", color: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" },
                { name: "Laravel", color: "bg-red-500/10 text-red-500 border-red-500/20" },
                { name: "PostgreSQL", color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" },
                { name: "MongoDB", color: "bg-green-400/10 text-green-400 border-green-400/20" },
                { name: "Docker", color: "bg-blue-400/10 text-blue-400 border-blue-400/20" },
                { name: "AWS", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
                { name: "GraphQL", color: "bg-pink-500/10 text-pink-500 border-pink-500/20" },
                { name: "Redis", color: "bg-red-400/10 text-red-400 border-red-400/20" },
                { name: "Git", color: "bg-orange-400/10 text-orange-400 border-orange-400/20" },
                { name: "TailwindCSS", color: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20" },
                { name: "Next.js", color: "bg-white/10 text-white border-white/20" },
              ].map((tech, idx) => (
                <motion.span
                  key={tech.name}
                  className={`px-4 py-2 rounded-full text-sm font-medium border ${tech.color} hover:scale-110 transition-all duration-300 cursor-default`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-background to-card/30" />
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-40 right-20 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-40 left-20 w-72 h-72 rounded-full bg-purple-500/5 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <motion.span
              className="text-accent font-medium mb-3 flex items-center justify-center gap-2 text-sm tracking-wider uppercase"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <FolderGit2 className="w-4 h-4" />
              Portfolio Showcase
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A selection of projects I&apos;ve worked on, showcasing my expertise in full-stack development and problem-solving.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.projects.map((project, idx) => (
              <motion.div
                key={idx}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              >
                <motion.div
                  className="relative h-full bg-card/60 backdrop-blur-sm border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent/30 hover:shadow-[0_20px_60px_-15px_rgba(34,211,238,0.2)]"
                  whileHover={{ y: -8 }}
                >
                  {/* Project Image Placeholder with Gradient */}
                  <div className="relative h-48 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${
                      idx % 3 === 0 ? 'from-accent/20 via-accent/10 to-purple-500/20' :
                      idx % 3 === 1 ? 'from-purple-500/20 via-accent/10 to-blue-500/20' :
                      'from-blue-500/20 via-accent/10 to-cyan-500/20'
                    }`} />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_1px,transparent_1px)] bg-[length:20px_20px]" />
                    
                    {/* Project Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-20 h-20 rounded-2xl bg-card/80 border border-accent/20 flex items-center justify-center shadow-xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Code2 className="w-10 h-10 text-accent" />
                      </motion.div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Organization Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-border text-xs font-medium text-muted-foreground">
                        {project.organization}
                      </span>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-medium text-accent">
                        {project.duration}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    {/* Title & Team Size */}
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground bg-background/50 px-2 py-1 rounded-full">
                        <Users className="w-3 h-3" />
                        {project.teamSize}
                      </div>
                    </div>

                    {/* Overview */}
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.overview}
                    </p>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 4).map((tech, i) => (
                          <motion.span
                            key={i}
                            className="px-2.5 py-1 text-xs bg-accent/5 text-accent/80 rounded-lg border border-accent/10 hover:bg-accent/10 hover:border-accent/30 transition-all duration-300"
                            whileHover={{ scale: 1.05, y: -2 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="px-2.5 py-1 text-xs bg-background/50 text-muted-foreground rounded-lg border border-border">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      {project.name === "E-commerce Platform" ? (
                        // Disable button for E-commerce Platform project specifically
                        <Button
                          variant="outline"
                          disabled
                          className="flex-1 border-border/50 text-muted-foreground gap-2 text-sm cursor-not-allowed"
                        >
                          <Lock className="w-4 h-4" />
                          Internal Project
                        </Button>
                      ) : project.link ? (
                        // If live URL exists, go directly to external link
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            variant="outline"
                            className="w-full border-accent/30 hover:bg-accent hover:text-background gap-2 text-sm group/btn transition-all duration-300"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View Live
                            <span className="inline-block group-hover/btn:translate-x-1 transition-transform">
                              →
                            </span>
                          </Button>
                        </motion.a>
                      ) : (
                        // If no live URL, go to internal detail page
                        <Link
                          to={`/project/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          className="flex-1"
                        >
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button
                              variant="outline"
                              className="w-full border-accent/30 hover:bg-accent hover:text-background gap-2 text-sm group/btn transition-all duration-300"
                            >
                              <Eye className="w-4 h-4" />
                              View Details
                              <span className="inline-block group-hover/btn:translate-x-1 transition-transform">
                                →
                              </span>
                            </Button>
                          </motion.div>
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* View All CTA */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <motion.a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 text-muted-foreground hover:text-foreground"
              whileHover={{ y: -4 }}
            >
              <Github className="w-5 h-5" />
              <span>View All Projects on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={sectionViewport} variants={fadeInUp}>
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-accent/10 to-accent/5 animate-pulse" style={{ animationDuration: "3s" }} />
        <motion.div className="max-w-4xl mx-auto text-center relative z-10" variants={staggerContainer}>
          <motion.div className="mb-8" variants={fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Let&apos;s Work Together</h2>
            <p className="text-lg text-muted-foreground">
              I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 text-base px-8 py-6 rounded-full">
              <a href={`mailto:${portfolioData.profile.email}`} className="flex items-center gap-2">
                <Mail size={20} />
                Send me an Email
              </a>
            </Button>
            <Button variant="outline" className="border-accent/30 hover:bg-accent/10 gap-2 text-base px-8 py-6 rounded-full">
              <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Linkedin size={20} />
                Connect on LinkedIn
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2026 {portfolioData.profile.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              GitHub
            </a>
            <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${portfolioData.profile.email}`} className="hover:text-accent transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
