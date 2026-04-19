import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  ArrowLeft, 
  Building2, 
  Users, 
  Clock, 
  Briefcase,
  Layers,
  Database,
  GitBranch,
  Container,
  Cloud,
  Wrench,
  CheckCircle,
  Play,
  Code2,
  Github,
  FolderGit2,
  Star,
  Zap,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import portfolioData from "@/data/portfolio.json";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  // Scroll to top when entering detail page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const project = portfolioData.projects.find(
    (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === projectId
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-6">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Button onClick={() => navigate("/")} className="bg-accent text-accent-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const projectFeatures = (project as any).features || [];
  const detailedFeatures = (project as any).detailedFeatures;

  const projectDetails = {
    backend: (project as any).backend || "Laravel (PHP)",
    frontend: (project as any).frontend || "React",
    database: (project as any).database || "MySQL",
    release: (project as any).release || "Git / Manual Deploy",
    versionControl: (project as any).versionControl || "Git",
    pmTools: (project as any).pmTools || "Jira",
    projectNature: (project as any).projectNature || "Client Project",
    status: (project as any).status || "completed"
  };

  const projectIndex = portfolioData.projects.findIndex(p => p.name === project.name);

  // Get gradient based on project index
  const gradients = [
    "from-accent/20 via-purple-500/10 to-background",
    "from-purple-500/20 via-accent/10 to-background",
    "from-blue-500/20 via-accent/10 to-background"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <motion.nav 
        className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button 
            onClick={() => { navigate("/"); setTimeout(() => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="font-medium">Back to Portfolio</span>
          </button>
          <a 
            href={portfolioData.profile.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center hover:bg-accent/20 transition-colors"
          >
            <Github className="w-5 h-5 text-accent" />
          </a>
        </div>
      </motion.nav>

      {/* Hero Section with Gradient Background */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Effects */}
        <div className={`absolute inset-0 bg-gradient-to-b ${gradients[projectIndex % 3]} pointer-events-none`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1)_0%,transparent_50%)]" />
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-40 right-20 w-64 h-64 rounded-full bg-accent/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm">
              <FolderGit2 className="w-4 h-4 text-accent" />
              <span className="text-accent text-sm font-medium">{project.organization}</span>
              <span className="w-1 h-1 rounded-full bg-accent/50" />
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                projectDetails.status === 'ongoing' 
                  ? 'bg-yellow-500/10 text-yellow-500' 
                  : 'bg-green-500/10 text-green-500'
              }`}>
                {projectDetails.status === 'ongoing' ? 'In Progress' : 'Completed'}
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-center mb-6 leading-tight"
          >
            {project.name}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground text-center max-w-3xl mx-auto mb-10"
          >
            {project.overview}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-4"
          >
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 px-6 rounded-full">
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Project
                </Button>
              </a>
            )}
            <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-accent/30 hover:bg-accent/10 gap-2 px-6 rounded-full">
                <Github className="w-4 h-4" />
                View Code
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Project Stats Cards */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: Users, label: "Team", value: `${project.teamSize} members` },
              { icon: Clock, label: "Duration", value: project.duration },
              { icon: Briefcase, label: "Role", value: project.role },
              { icon: Zap, label: "Status", value: projectDetails.status === 'ongoing' ? 'Active' : 'Completed' },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                className="bg-card/60 backdrop-blur-md border border-border/50 rounded-2xl p-5 hover:border-accent/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                <p className="font-semibold text-foreground">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-20">
          
          {/* Project Screenshots Gallery - For Restaurant Project */}
          {project.name.toLowerCase().includes("restaurant") && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Project Screenshots</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Hero/Homepage Screenshot */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-amber-50/30 to-orange-50/30 p-4">
                    <img 
                      src="/images/projects/hero.png" 
                      alt="Restaurant Homepage - Party Menu"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Hero image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Party Menu & Hero Section</p>
                      <p className="text-xs text-white/80">Homepage with promotional content</p>
                    </div>
                  </div>
                </motion.div>

                {/* Menu/Ordering Screenshot */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-green-50/30 to-emerald-50/30 p-4">
                    <img 
                      src="/images/projects/menu.png" 
                      alt="Restaurant Menu - Food Catalog"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Menu image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Menu & Ordering</p>
                      <p className="text-xs text-white/80">Product catalog with filters</p>
                    </div>
                  </div>
                </motion.div>

                {/* Invoice/Billing Screenshot */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-blue-50/30 to-cyan-50/30 p-4">
                    <img 
                      src="/images/projects/invoice.png" 
                      alt="Restaurant Invoice - Order Receipt"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Invoice image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Invoice & Billing</p>
                      <p className="text-xs text-white/80">Order receipt and admin view</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* Project Screenshots Gallery - For Tailor Project */}
          {project.name.toLowerCase().includes("tailor") && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Code2 className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Project Screenshots</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tailor Home/Activity Ledger */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-cyan-50/30 to-accent/10 p-4">
                    <img 
                      src="/images/projects/tailor-home.png" 
                      alt="Tailor System - Home Dashboard"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Tailor home image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Home Dashboard</p>
                      <p className="text-xs text-white/80">Overview and key metrics</p>
                    </div>
                  </div>
                </motion.div>

                {/* Tailor Cart */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-purple-50/30 to-pink-50/30 p-4">
                    <img 
                      src="/images/projects/tailor-cart.png" 
                      alt="Tailor System - Shopping Cart"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Tailor cart image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Shopping Cart</p>
                      <p className="text-xs text-white/80">Order customization and checkout</p>
                    </div>
                  </div>
                </motion.div>

                {/* Tailor Order */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-amber-50/30 to-orange-50/30 p-4">
                    <img 
                      src="/images/projects/tailor-order.png" 
                      alt="Tailor System - Order Management"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Tailor order image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Order Management</p>
                      <p className="text-xs text-white/80">Order details and tracking</p>
                    </div>
                  </div>
                </motion.div>

                {/* Tailor Activity Ledger */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="group relative overflow-hidden rounded-2xl bg-card/50 border border-border/50 hover:border-accent/30 transition-all shadow-lg"
                >
                  <div className="relative h-[400px] flex items-center justify-center bg-gradient-to-br from-emerald-50/30 to-green-50/30 p-4">
                    <img 
                      src="/images/projects/tailor-activity-ledger.png" 
                      alt="Tailor System - Activity Ledger"
                      className="w-full h-full object-contain object-center rounded-lg"
                      onError={(e) => console.error('Tailor ledger image failed to load', e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <p className="text-sm font-medium">Activity Ledger</p>
                      <p className="text-xs text-white/80">Financial tracking and reports</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* Detailed Features */}
          {detailedFeatures && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold">Complete Feature List</h2>
                  <p className="text-muted-foreground text-sm mt-1">
                    Comprehensive tailor shop management system
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                {Object.entries(detailedFeatures).map(([key, features], sectionIdx) => {
                  const titles: Record<string, string> = {
                    accountSecurity: "Account & Security",
                    onlineShop: "Online Shop / Ordering",
                    publicPages: "Public Information Pages",
                    dashboard: "Dashboard & Analytics",
                    orderManagement: "Order Management",
                    customerManagement: "Customer Management",
                    productManagement: "Menu & Product Management",
                    categoryManagement: "Category Management",
                    postManagement: "Blog/Post Management",
                    couponManagement: "Coupon Management",
                    popupManagement: "Promotional Popup Management",
                    reservationManagement: "Reservation Management",
                    inquiryManagement: "Customer Inquiry Management",
                    workerPayments: "Worker Payments",
                    workerSalary: "Worker Salary Management",
                    dealerPurchases: "Dealer Purchases",
                    expenses: "Miscellaneous Expenses",
                    financialOverview: "Financial Overview",
                    ledger: "Activity Ledger",
                    billing: "Billing & Payments",
                    inventory: "Inventory Management",
                    reports: "Reports & Analytics",
                    notifications: "Notifications",
                    settings: "Settings & Configuration"
                  };

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: sectionIdx * 0.05 }}
                      className="group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mt-1 group-hover:bg-accent/20 transition-colors">
                          <span className="text-accent text-sm font-bold">{sectionIdx + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                            {titles[key] || key}
                          </h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                            {(features as string[]).map((feature: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-muted-foreground text-sm">
                                <span className="text-accent/60 mt-1.5">•</span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {sectionIdx < Object.keys(detailedFeatures).length - 1 && (
                        <div className="ml-12 mt-8 border-b border-border/50" />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-16 grid grid-cols-3 gap-6"
              >
                <div className="text-center p-6 rounded-2xl bg-accent/5 border border-accent/10">
                  <p className="text-3xl font-bold text-accent mb-1">{Object.keys(detailedFeatures).length}</p>
                  <p className="text-sm text-muted-foreground">Feature Areas</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-accent/5 border border-accent/10">
                  <p className="text-3xl font-bold text-accent mb-1">10+</p>
                  <p className="text-sm text-muted-foreground">Data Types</p>
                </div>
                <div className="text-center p-6 rounded-2xl bg-accent/5 border border-accent/10">
                  <p className="text-3xl font-bold text-accent mb-1">2</p>
                  <p className="text-sm text-muted-foreground">System Sides</p>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* Default Features (for projects without detailedFeatures) */}
          {!detailedFeatures && projectFeatures.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Key Features</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectFeatures.map((feature: string, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-accent/20 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-accent text-xs font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Technology Stack */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <Layers className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Technology Stack</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: () => <span className="text-red-500 font-bold">BE</span>, label: "Backend", value: projectDetails.backend, color: "bg-red-500/10" },
                { icon: () => <span className="text-blue-500 font-bold">FE</span>, label: "Frontend", value: projectDetails.frontend, color: "bg-blue-500/10" },
                { icon: Database, label: "Database", value: projectDetails.database, color: "bg-indigo-500/10" },
                { icon: GitBranch, label: "Version Control", value: projectDetails.versionControl, color: "bg-orange-500/10" },
              ].map((tech, idx) => (
                <motion.div
                  key={tech.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-card/50 border border-border/50 hover:border-accent/20 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-xl ${tech.color} flex items-center justify-center flex-shrink-0`}>
                    {typeof tech.icon === 'function' && tech.icon.name !== 'Database' && tech.icon.name !== 'GitBranch' ? <tech.icon /> : <tech.icon className="w-6 h-6 text-accent" />}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{tech.label}</p>
                    <p className="font-semibold text-foreground text-lg">{tech.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Development Info */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Development & Deployment</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Container, label: "Release", value: projectDetails.release },
                { icon: Cloud, label: "Type", value: projectDetails.projectNature },
                { icon: Play, label: "PM Tool", value: projectDetails.pmTools },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-accent/20 transition-colors"
                >
                  <item.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                  <p className="font-semibold text-foreground">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Tech Stack Tags */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold mb-6">Technologies Used</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {project.techStack.map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-5 py-2.5 bg-accent/10 text-accent rounded-full border border-accent/20 font-medium hover:bg-accent/20 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

{/* Footer CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Interested in working together?</h2>
            <p className="text-muted-foreground mb-8">
              I&apos;m always open to discussing new projects and opportunities.
            </p>
            <div className="flex justify-center gap-4">
              <a href={`mailto:${portfolioData.profile.email}`}>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 rounded-full px-6">
                  <Star className="w-4 h-4" />
                  Get In Touch
                </Button>
              </a>
              <Button variant="outline" className="border-accent/30 hover:bg-accent/10 rounded-full px-6" onClick={() => { navigate("/"); setTimeout(() => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}>
                  View All Projects
                </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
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
