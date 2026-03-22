import { motion } from "framer-motion";
import { Building2, User, MapPin } from "lucide-react";

const items = [
  { icon: User, title: "Proprietor", desc: "Dasuri Abhilash Yadav" },
  { icon: Building2, title: "Constitution", desc: "Proprietorship" },
  { icon: MapPin, title: "Operations", desc: "Pan-India capability" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 10 },
  visible: (i: number) => ({
    opacity: 1, y: 0, rotateX: 0,
    transition: { duration: 0.5, delay: 0.2 + i * 0.15, ease: "easeOut" as const },
  }),
};

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">About VVR Projects</h2>
        <p className="text-muted-foreground max-w-3xl mb-10">
          VVR Projects is a proprietorship firm led by <strong className="text-foreground">Dasuri Abhilash Yadav</strong>, specializing in engineering workshop &amp; fabrication works. We deliver precision-engineered steel structures and high-altitude installations across India, with an unwavering commitment to safety and quality.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ y: -8, boxShadow: "0 20px 40px -15px hsl(var(--accent) / 0.2)" }}
            className="border border-border rounded-lg p-6 bg-card transition-colors duration-300 cursor-default"
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.4 }}
            >
              <item.icon className="text-accent mb-3" size={28} />
            </motion.div>
            <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
            <p className="text-muted-foreground text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
