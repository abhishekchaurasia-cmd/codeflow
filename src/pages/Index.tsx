import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Zap, Eye, Code2 } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Eye,
      title: "Visual Learning",
      description: "Watch code execution flow through animated diagrams instead of reading walls of text.",
    },
    {
      icon: Zap,
      title: "Step-by-Step",
      description: "Control the pace with play, pause, and step controls. Learn at your own speed.",
    },
    {
      icon: Code2,
      title: "Code Highlighting",
      description: "See the relevant code highlighted in sync with each animation step.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground"
            >
              <Play className="h-3 w-3 fill-primary text-primary" />
              Interactive Learning Tool
            </motion.div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              See How{" "}
              <span className="text-primary">Code Actually Flows</span>
            </h1>

            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Stop reading, start seeing. Watch React and Next.js concepts come alive
              through animated visualizations that make complex code patterns crystal clear.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button asChild size="lg" className="gap-2">
                <Link to="/visualizer">
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#features">See Features</a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Preview illustration */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="relative rounded-xl border bg-card p-2 shadow-2xl shadow-primary/5">
              <div className="flex items-center gap-2 border-b px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-node-client/60" />
                  <div className="h-3 w-3 rounded-full bg-node-browser/60" />
                </div>
                <span className="ml-4 text-sm text-muted-foreground">Code Flow Visualizer</span>
              </div>
              
              {/* Animated preview diagram */}
              <div className="relative h-64 overflow-hidden rounded-b-lg bg-muted/30 p-6 md:h-80">
                <svg className="h-full w-full" viewBox="0 0 600 200">
                  {/* Connection lines */}
                  <motion.path
                    d="M 80 100 L 180 100"
                    stroke="hsl(var(--edge-inactive))"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                  />
                  <motion.path
                    d="M 230 100 L 330 100"
                    stroke="hsl(var(--edge-inactive))"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                  />
                  <motion.path
                    d="M 380 100 L 480 100"
                    stroke="hsl(var(--edge-inactive))"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                  />

                  {/* Browser node */}
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                  >
                    <circle cx="55" cy="100" r="30" fill="hsl(var(--node-browser))" />
                    <text x="55" y="105" textAnchor="middle" fill="white" fontSize="10" fontWeight="500">Browser</text>
                  </motion.g>

                  {/* Server component node */}
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.3 }}
                  >
                    <rect x="155" y="70" width="100" height="60" rx="8" fill="hsl(var(--node-server))" />
                    <text x="205" y="95" textAnchor="middle" fill="white" fontSize="10" fontWeight="500">Server</text>
                    <text x="205" y="110" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Component</text>
                  </motion.g>

                  {/* API route node */}
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.3 }}
                  >
                    <rect x="305" y="70" width="100" height="60" rx="8" fill="hsl(var(--node-api))" />
                    <text x="355" y="95" textAnchor="middle" fill="white" fontSize="10" fontWeight="500">API</text>
                    <text x="355" y="110" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Route</text>
                  </motion.g>

                  {/* Database node */}
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.3 }}
                  >
                    <ellipse cx="505" cy="80" rx="35" ry="12" fill="hsl(var(--node-database))" />
                    <rect x="470" y="80" width="70" height="35" fill="hsl(var(--node-database))" />
                    <ellipse cx="505" cy="115" rx="35" ry="12" fill="hsl(var(--node-database))" />
                    <ellipse cx="505" cy="80" rx="35" ry="12" fill="hsl(var(--node-database))" stroke="hsl(var(--node-database-foreground))" strokeWidth="1" opacity="0.3" />
                    <text x="505" y="102" textAnchor="middle" fill="white" fontSize="10" fontWeight="500">Database</text>
                  </motion.g>
                </svg>

                {/* Animated pulse overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t bg-muted/30 py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Learn by Watching, Not Reading
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Traditional tutorials throw code at you. We show you how it actually executes,
              step by step, with animated visualizations.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Three Learning Scenarios
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Master key concepts through interactive visualizations of real-world patterns.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "API Data Fetching",
                description: "See how data flows from database to browser through API routes.",
                color: "bg-node-api/10 border-node-api/30",
                icon: "🔄",
              },
              {
                title: "Import / Export",
                description: "Understand how modules connect and components compose together.",
                color: "bg-node-client/10 border-node-client/30",
                icon: "📦",
              },
              {
                title: "Server vs Client",
                description: "Learn when code runs on server versus client, and why it matters.",
                color: "bg-node-server/10 border-node-server/30",
                icon: "⚡",
              },
            ].map((scenario, index) => (
              <motion.div
                key={scenario.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className={`rounded-xl border p-6 ${scenario.color}`}
              >
                <span className="mb-4 block text-4xl">{scenario.icon}</span>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{scenario.title}</h3>
                <p className="text-sm text-muted-foreground">{scenario.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-12 text-center"
          >
            <Button asChild size="lg" className="gap-2">
              <Link to="/visualizer">
                Start Visualizing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Code Flow Visualizer — Learn by seeing, not just reading.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
