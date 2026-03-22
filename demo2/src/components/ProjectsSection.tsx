import { motion } from "framer-motion";
import { MapPin, Calendar, Building } from "lucide-react";
import projectImg from "@/assets/project-eugia.jpg";

const details = [
  { icon: Building, label: "Client", value: "Eugia Pharma Specialities Ltd" },
  { icon: MapPin, label: "Location", value: "Pashamylaram, Medak District" },
  { icon: Calendar, label: "Scope", value: "High-altitude structural fabrication & erection" },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-background overflow-hidden">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Key Projects</h2>
        <motion.div
          className="h-1 w-16 bg-accent rounded-full mb-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <p className="text-muted-foreground max-w-2xl">
          Delivering complex fabrication projects for India's leading industrial enterprises.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-lg border border-border group"
        >
          <motion.img
            src={projectImg}
            alt="Eugia Pharma Specialities fabrication project showing steel structure erection"
            className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Eugia Pharma Specialities Limited
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Unit 3 EOU — Large-scale structural fabrication and high-altitude erection for a pharmaceutical manufacturing facility. This project demanded precision engineering, strict safety compliance at heights exceeding 9 meters, and coordination with multiple stakeholders.
          </p>
          <div className="space-y-3">
            {details.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 text-sm"
              >
                <item.icon className="text-accent shrink-0" size={18} />
                <span className="text-muted-foreground">{item.label}:</span>
                <span className="text-foreground font-medium">{item.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
