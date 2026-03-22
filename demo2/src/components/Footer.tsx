import { motion } from "framer-motion";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-10 no-print">
    <div className="container px-4">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display font-extrabold text-xl mb-2">
            VVR <span className="text-accent">PROJECTS</span>
          </p>
          <p className="text-sm opacity-70">
            Engineering Workshop &amp; Fabrication Works. Precision-built structures, delivered safely across India.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="font-bold mb-2 text-sm">Quick Links</p>
          <div className="grid grid-cols-2 gap-1 text-sm opacity-70">
            {["About", "Services", "Projects", "Certifications", "Safety", "Contact"].map((l) => (
              <motion.a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="hover:opacity-100 transition-opacity py-0.5"
                whileHover={{ x: 4 }}
              >
                {l}
              </motion.a>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="font-bold mb-2 text-sm">Social</p>
          <div className="flex gap-3 text-sm opacity-70">
            {["LinkedIn", "Facebook", "Instagram"].map((s) => (
              <motion.a
                key={s}
                href="#"
                className="hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {s}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="border-t border-primary-foreground/20 pt-6 text-xs opacity-60 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} VVR Projects. All rights reserved. GSTIN: 36CHAPD3904K1ZL</p>
        <p>Operating Areas: All India | Disclaimer: All information is subject to verification.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
