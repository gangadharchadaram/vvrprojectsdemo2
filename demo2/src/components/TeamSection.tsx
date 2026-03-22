import { motion } from "framer-motion";
import { HardHat, Wrench, Users } from "lucide-react";

const categories = [
  { icon: HardHat, title: "Skilled Workers", desc: "Certified welders, fitters, and fabricators with years of industrial experience." },
  { icon: Wrench, title: "Semi-Skilled Workers", desc: "Trained operators and assistants supporting fabrication and installation operations." },
  { icon: Users, title: "Unskilled Support", desc: "General labor force ensuring logistics, material handling, and site preparation." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateY: -15 },
  visible: { opacity: 1, y: 0, rotateY: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const TeamSection = () => (
  <section id="team" className="py-20 bg-background">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Team & Workforce</h2>
        <motion.div
          className="h-1 w-16 bg-accent mx-auto rounded-full mb-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A multi-tier workforce insured and trained for high-risk industrial environments.
        </p>
      </motion.div>
      <motion.div
        className="grid md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {categories.map((c) => (
          <motion.div
            key={c.title}
            variants={cardVariants}
            whileHover={{ y: -10, boxShadow: "0 20px 40px -15px hsl(var(--accent) / 0.2)" }}
            className="border border-border rounded-lg p-6 bg-card text-center group cursor-default transition-all duration-300"
          >
            <motion.div
              className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors duration-300"
              whileHover={{ scale: 1.15, rotate: 10 }}
            >
              <c.icon className="text-accent" size={30} />
            </motion.div>
            <h3 className="font-bold text-foreground mb-2">{c.title}</h3>
            <p className="text-muted-foreground text-sm">{c.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default TeamSection;
