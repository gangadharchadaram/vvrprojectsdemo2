import { motion } from "framer-motion";
import { FileText, Printer, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const certDetails = [
  { label: "GSTIN", value: "36CHAPD3904K1ZL" },
  { label: "Legal Name", value: "VVR Projects" },
  { label: "Trade Name", value: "VVR Projects" },
  { label: "Constitution", value: "Proprietorship" },
  { label: "Registration Date", value: "March 13, 2025" },
  { label: "Principal Place", value: "Engineering Workshop & Fabrication Works" },
];

const CertificationsSection = () => (
  <section id="certifications" className="py-20 section-alt print-section">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Certifications & Registrations</h2>
        <motion.div
          className="h-1 w-16 bg-accent mx-auto rounded-full mb-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fully registered and compliant with Indian taxation and business regulations.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        whileHover={{ boxShadow: "0 25px 60px -15px hsl(var(--primary) / 0.15)" }}
        className="max-w-lg mx-auto border-2 border-border rounded-lg bg-card p-8 transition-all duration-500"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className="w-10 h-10 rounded bg-primary flex items-center justify-center"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <FileText className="text-primary-foreground" size={20} />
          </motion.div>
          <div>
            <p className="font-bold text-foreground text-lg">GST Registration</p>
            <p className="text-muted-foreground text-xs">Government of India</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          {certDetails.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }}
              className="flex justify-between border-b border-border pb-2 last:border-0 group"
            >
              <span className="text-muted-foreground flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {item.label}
              </span>
              <span className="text-foreground font-medium text-right">{item.value}</span>
            </motion.div>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-6 w-full no-print group"
          onClick={() => window.print()}
        >
          <Printer size={16} className="group-hover:animate-bounce" />
          Print Certificate
        </Button>
      </motion.div>
    </div>
  </section>
);

export default CertificationsSection;
