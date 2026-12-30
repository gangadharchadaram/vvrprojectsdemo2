import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Factory, Truck, Handshake, ClipboardList, Settings, Phone, Mail } from "lucide-react";

const partners = [
  { name: "Sattiraju Merugu", initials: "SM", image: "/images/team/sattiraju.jpeg" },
  { name: "Bhooloka Vasupalli", initials: "BV", image: "/images/team/bhooloka.jpeg" },
];
const operations = [
  { icon: Factory, title: "Production Planning", description: "Coordinating concrete production around project requirements." },
  { icon: ShieldCheck, title: "Quality Assurance", description: "A focus on concrete strength, consistency and durability." },
  { icon: Settings, title: "Technical Coordination", description: "Understanding mix requirements and construction needs." },
  { icon: Truck, title: "Logistics & Delivery", description: "Planning supply schedules and site coordination." },
  { icon: ClipboardList, title: "Project Coordination", description: "Supporting clear communication throughout the enquiry and supply process." },
  { icon: Handshake, title: "Customer Relations", description: "Building professional, long-term customer relationships." },
];
const values = ["Quality comes first.", "Communicate with clarity.", "Work with accountability.", "Build lasting relationships."];
const Label = ({ number, children, light = false }) => (
  <div className={`flex items-center gap-3 mb-6 text-xs font-bold uppercase tracking-widest ${light ? "text-industrial-orange" : "text-[#B45309]"}`}>
    <span>{number}</span><span className="w-10 h-px bg-current" aria-hidden="true" />{children}
  </div>
);
const PartnerPortrait = ({ partner }) => {
  const [failed, setFailed] = useState(false);
  return <div className="relative min-h-[300px] h-full bg-industrial-navy bg-grid-pattern bg-grid overflow-hidden flex items-center justify-center">
    <span className="font-heading text-[clamp(5rem,12vw,10rem)] font-bold tracking-tighter text-white/20" aria-hidden="true">{partner.initials}</span>
    {!failed && <img src={partner.image} alt={partner.name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 w-full h-full object-cover" />}
    <span className="absolute bottom-0 left-0 bg-industrial-orange text-industrial-navy px-4 py-3 text-xs font-bold uppercase tracking-widest">Leadership</span>
  </div>;
};
export const Team = () => {
  const reduced = useReducedMotion();
  const reveal = reduced ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };
  const quoteClass = "inline-flex items-center justify-between gap-6 bg-industrial-navy text-white hover:bg-industrial-orange hover:text-industrial-navy px-6 py-4 font-bold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
  return <div className="font-body bg-industrial-concrete text-industrial-navy" data-testid="team-page">
    <section className="bg-grid-pattern bg-grid border-b border-industrial-grey" data-testid="hero-section">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600 mb-10"><Link to="/" className="hover:underline">Home</Link> / <span aria-current="page">Team</span></nav>
        <motion.div {...reveal} className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8"><Label number="01">Our people</Label><h1 className="font-heading text-[clamp(2.8rem,6vw,6rem)] font-bold leading-none tracking-[-0.055em]">People behind<br/><span className="text-[#B45309]">the foundation.</span></h1></div>
          <div className="lg:col-span-4"><p className="text-slate-600 leading-relaxed mb-6">Building strength through leadership, professional coordination and a commitment to our customers.</p><Link to="/about" className={quoteClass}>Discover Our Company <ArrowUpRight size={20}/></Link></div>
        </motion.div>
      </div>
    </section>
    <section className="bg-white py-16 lg:py-28" data-testid="leadership-section">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
        <Label number="02">Designated partners</Label><h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-12">Leadership with purpose.</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          {partners.map((partner, index) => <motion.article key={partner.name} {...reveal} className={`border border-industrial-grey grid sm:grid-cols-2 ${index === 1 ? "lg:mt-16" : "lg:mb-16"}`}>
            <PartnerPortrait partner={partner}/><div className="p-7 lg:p-9 flex flex-col justify-between gap-10"><span className="text-[#B45309] text-xs font-bold tracking-widest">PARTNER / 0{index+1}</span><div><h3 className="font-heading text-3xl font-bold tracking-tight mb-3">{partner.name}</h3><p className="font-bold text-[#B45309]">Designated Partner</p><p className="text-slate-600 text-sm mt-3">Andhra Pradesh, India</p></div><div className="border-t border-industrial-grey pt-4 text-xs font-bold">VISAKHA READY MIX CONCRETE LLP</div></div>
          </motion.article>)}
        </div>
      </div>
    </section>
    <section className="bg-industrial-navy text-white py-16 lg:py-24" data-testid="operations-section"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20"><Label number="03" light>Operational focus</Label><h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4">Working towards <span className="text-industrial-orange">one goal.</span></h2><p className="text-slate-300 max-w-xl mb-12">Our operational priorities support a coordinated, quality-focused approach to concrete supply.</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/20">{operations.map(({icon: Icon,title,description},index)=><motion.article key={title} {...reveal} className="p-7 lg:p-9 border-b border-r border-white/20 hover:bg-white/5 transition-colors"><div className="flex justify-between items-center mb-8 text-industrial-orange"><span className="text-xs font-bold">0{index+1}</span><Icon size={30} strokeWidth={1.5}/></div><h3 className="font-heading text-2xl font-bold mb-3">{title}</h3><p className="text-slate-300 text-sm leading-relaxed">{description}</p></motion.article>)}</div></div></section>
    <section className="py-16 lg:py-24" data-testid="values-section"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-2 gap-12"><motion.div {...reveal}><Label number="04">Our culture</Label><h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6">Principles we<br/><span className="text-[#B45309]">build on.</span></h2><p className="text-slate-600 max-w-md leading-relaxed">We believe strong foundations begin with a shared commitment to quality, accountability and professional service.</p></motion.div><div className="border-t border-industrial-grey">{values.map((value,index)=><motion.div key={value} {...reveal} className="flex gap-6 items-center py-7 border-b border-industrial-grey"><span className="font-heading text-3xl text-[#B45309]">0{index+1}</span><h3 className="font-heading text-xl sm:text-2xl font-bold">{value}</h3></motion.div>)}</div></div></section>
    <section className="bg-industrial-orange py-16 lg:py-24" data-testid="cta-section"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-10 items-end"><div className="lg:col-span-8"><div className="text-xs font-bold uppercase tracking-widest mb-6">05 / Connect with us</div><h2 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight mb-6">Let's build<br/>something together.</h2><p className="max-w-xl leading-relaxed">Discuss your concrete requirements with VISAKHA RMC.</p></div><div className="lg:col-span-4 flex flex-col gap-5"><Link to="/contact#quotation-form" className="flex justify-between items-center gap-4 bg-industrial-navy text-white hover:bg-white hover:text-industrial-navy p-5 font-bold transition-colors">Request a Quote <ArrowUpRight size={22}/></Link><a href="tel:+919298755370" className="flex items-center gap-3 font-bold"><Phone size={19}/>+91 92987 55370</a><a href="mailto:sattiraju@visakharmc.com" className="flex items-center gap-3 text-sm font-semibold break-all"><Mail size={19} className="shrink-0"/>sattiraju@visakharmc.com</a></div></div></section>
  </div>;
};
