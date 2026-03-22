import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import { ChevronDown } from "lucide-react";

const floatingParticles = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 4 + Math.random() * 8,
  duration: 6 + Math.random() * 8,
  delay: Math.random() * 4,
}));

const HeroSection = () => (
  <section
    id="hero"
    className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
  >
    <motion.img
      src={heroBg}
      alt="Industrial fabrication workshop with welding and steel structures"
      className="absolute inset-0 w-full h-full object-cover"
      loading="eager"
      initial={{ scale: 1.15 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.8, ease: "easeOut" }}
    />
    <div className="absolute inset-0 bg-primary/80" />

    {/* Floating particles */}
    {floatingParticles.map((p) => (
      <motion.div
        key={p.id}
        className="absolute rounded-full bg-accent/30"
        style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
        animate={{ y: [-20, 20, -20], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
      />
    ))}

    <div className="relative z-10 container text-center px-4 py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground leading-tight mb-6"
        >
          Precision Engineering.
          <br />
          <motion.span
            className="text-accent inline-block"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Elevated Safety.
          </motion.span>
        </motion.h1>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10"
      >
        Engineering workshop &amp; fabrication works specializing in high-altitude fabrication (&gt;9m). Trusted across India for safety-critical industrial projects.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">Get a Quote</a>
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
          <Button variant="hero-outline" size="lg" asChild>
            <a href="#contact">Contact Us</a>
          </Button>
        </motion.div>
      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.a
      href="#about"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <ChevronDown size={32} />
    </motion.a>
  </section>
);

export default HeroSection;
