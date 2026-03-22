import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ShieldCheck, HeartPulse, AlertTriangle, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: AlertTriangle, value: ">9m", label: "High-Altitude Capability", isCounter: false },
  { icon: HeartPulse, value: "23", label: "Lives Insured", isCounter: true },
  { icon: ShieldCheck, value: "100", label: "Safety Compliance", isCounter: true, suffix: "%" },
  { icon: Users, value: "All India", label: "Operating Reach", isCounter: false },
];

const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        const val = { v: 0 };
        const controls = animate(val.v, target, {
          duration: 1.5,
          ease: "easeOut",
          onUpdate: (v) => setCount(Math.round(v)),
        });
        return () => controls.stop();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <p ref={ref} className="text-3xl font-extrabold mb-1">{count}{suffix}</p>;
};

const SafetySection = () => (
  <section id="safety" className="py-20 trust-section overflow-hidden">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Safety & Compliance</h2>
        <motion.div
          className="h-1 w-16 bg-accent mx-auto rounded-full mb-4"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <p className="opacity-80 max-w-2xl mx-auto">
          Safety is non-negotiable. Every worker is insured, every site follows strict high-risk protocols, and every project meets the highest standards of industrial safety.
        </p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="text-center p-6 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm transition-all duration-300"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
            >
              <s.icon className="mx-auto mb-3 text-accent" size={32} />
            </motion.div>
            {s.isCounter ? (
              <Counter target={parseInt(s.value)} suffix={s.suffix} />
            ) : (
              <p className="text-3xl font-extrabold mb-1">{s.value}</p>
            )}
            <p className="text-sm opacity-80">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6"
      >
        {[
          { title: "Workforce Insurance — Policy 1", text: <>Covers <strong>15 lives</strong> — comprehensive protection for skilled and semi-skilled workers on all active project sites.</> },
          { title: "Workforce Insurance — Policy 2", text: <>Covers <strong>8 lives</strong> — additional coverage for specialized high-altitude crews and unskilled support personnel.</> },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            whileHover={{ scale: 1.03, borderColor: "hsl(var(--accent) / 0.5)" }}
            className="p-5 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 transition-all duration-300"
          >
            <h3 className="font-bold mb-2">{card.title}</h3>
            <p className="text-sm opacity-80">{card.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default SafetySection;
