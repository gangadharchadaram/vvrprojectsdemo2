import { motion } from "framer-motion";
import { Wrench, ArrowUpFromLine, HardHat, Settings } from "lucide-react";

const services = [
  { icon: Wrench, title: "Workshop Fabrication", desc: "Full-scale steel fabrication in our equipped workshop. Precision cutting, welding, and assembly of structural components." },
  { icon: ArrowUpFromLine, title: "High-Altitude Fabrication", desc: "Specialized fabrication and erection at heights exceeding 9 meters. Certified safety protocols for elevated work environments." },
  { icon: HardHat, title: "On-site Installation", desc: "Expert installation crews deployed to your site. Seamless integration of fabricated structures with existing infrastructure." },
  { icon: Settings, title: "Maintenance & Repair", desc: "Preventive and corrective maintenance of industrial steel structures. Minimizing downtime with rapid-response teams." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ServicesSection = () => (
  <section id="services" className="py-20 section-alt">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Our Services</h2>
        <motion.div
          className="h-1 w-16 bg-accent mx-auto rounded-full mb-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          End-to-end fabrication and installation services built on decades of industrial expertise.
        </p>
      </motion.div>
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={cardVariants}
            whileHover={{
              y: -10,
              boxShadow: "0 25px 50px -12px hsl(var(--accent) / 0.15)",
              borderColor: "hsl(var(--accent) / 0.4)",
            }}
            className="border border-border rounded-lg p-6 bg-card transition-all duration-300 group cursor-default"
          >
            <motion.div
              className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <s.icon className="text-accent" size={28} />
            </motion.div>
            <h3 className="font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
