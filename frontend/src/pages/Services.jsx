import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Factory, Truck, ShieldCheck, Settings, Phone, ClipboardList, MessageSquare, MapPin } from "lucide-react";
import whyRmc from "../assets/whyrmc.jpeg";

const services = [
  { title: "Ready-Mix Concrete", image: "ready-mix", icon: Factory, description: "Quality-focused ready-mix concrete solutions for residential, commercial, industrial and infrastructure construction requirements.", features: ["Project-specific concrete requirements", "Strength and consistency", "Quality-focused production"] },
  { title: "Concrete Pumping", image: "pumping", icon: Settings, description: "Concrete placement solutions to support efficient construction activities and challenging site requirements.", features: ["Construction site coordination", "Efficient concrete placement", "Project-specific requirements"] },
  { title: "Customized Mix Designs", image: "mix-design", icon: Settings, description: "Concrete mix solutions tailored to the strength, durability and performance requirements of individual projects.", features: ["Customized concrete requirements", "Performance-focused solutions", "Technical coordination"] },
  { title: "Bulk Concrete Supply", image: "bulk-supply", icon: Factory, description: "Concrete supply planning for large-scale construction projects with a focus on consistency and project requirements.", features: ["Large-scale project requirements", "Coordinated production", "Supply planning"] },
  { title: "Quality Assurance", image: "quality", icon: ShieldCheck, description: "A quality-focused approach to concrete production, supporting consistency, strength and durability.", features: ["Material quality focus", "Concrete consistency", "Production monitoring"] },
  { title: "Transportation & Delivery", image: "delivery", icon: Truck, description: "Coordinated transportation and delivery planning to support construction schedules and site requirements.", features: ["Delivery coordination", "Project schedule planning", "Construction site support"] },
];
const capabilities = [
  { icon: ShieldCheck, title: "Quality Focus", text: "Strength, consistency and durability." },
  { icon: Settings, title: "Mix Requirements", text: "Solutions aligned with individual project needs." },
  { icon: Factory, title: "Production Planning", text: "Coordinated concrete supply requirements." },
  { icon: Truck, title: "Delivery Coordination", text: "Planning around site access and schedules." },
];
const industries = ["Residential Construction", "Commercial Developments", "Industrial Construction", "Infrastructure Development", "High-Rise Buildings", "Foundation & Structural Works", "Institutional Buildings", "Road & Civil Works"];
const steps = [
  { icon: MessageSquare, title: "Discuss", text: "Share your project requirements and site details." },
  { icon: ClipboardList, title: "Plan", text: "Confirm mix requirements, quantity and delivery schedule." },
  { icon: Factory, title: "Prepare", text: "Coordinate production based on agreed requirements." },
  { icon: Truck, title: "Deliver", text: "Coordinate concrete delivery with your construction site." },
];
const number = (i) => String(i + 1).padStart(2, "0");
const Label = ({ n, children, light = false }) => <div className={`flex items-center gap-3 mb-6 text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-industrial-orange" : "text-[#B45309]"}`}><span>{n}</span><span className="w-10 h-px bg-current"/><span>{children}</span></div>;
const Quote = ({ service, children = "Request a Quote", className = "" }) => <Link to="/contact#quotation-form" state={service ? { service } : undefined} className={`group inline-flex items-center justify-between gap-6 bg-industrial-navy text-white px-6 py-4 font-bold text-sm hover:bg-industrial-orange hover:text-industrial-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 transition-colors ${className}`}>{children}<ArrowUpRight size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"/></Link>;

export const Services = () => {
  const reduced = useReducedMotion();
  const reveal = { initial: reduced ? false : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: reduced ? 0 : 0.55 } };
  return (
    <div className="font-body bg-industrial-concrete text-industrial-navy" data-testid="services-page">
      <section className="bg-grid-pattern bg-grid border-b border-industrial-grey">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-10"><Link to="/" className="hover:underline">Home</Link><span className="mx-3">/</span><span aria-current="page">Services</span></nav>
          <motion.div {...reveal} className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8"><Label n="01">Our expertise</Label><h1 className="font-heading font-bold text-[clamp(2.7rem,6vw,6.5rem)] leading-[1.02] tracking-[-0.055em]">Concrete for<br/><span className="text-[#B45309]">every ambition.</span></h1></div>
            <div className="lg:col-span-4 border-l-2 border-industrial-orange pl-6"><p className="text-gray-600 leading-relaxed mb-6">From foundations to large-scale developments, explore concrete solutions designed around your construction requirements.</p><Quote/></div>
          </motion.div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-industrial-grey pt-6 text-sm font-semibold"><span className="flex items-center gap-2"><ShieldCheck size={18}/> GST Registered LLP</span><span>GSTIN: 37ABDFV2421Q1ZR</span><span className="flex items-center gap-2"><MapPin size={18}/> Visakhapatnam, Andhra Pradesh</span></div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
          <Label n="02">Service catalogue</Label>
          <div className="flex flex-wrap gap-2 mb-12">{services.map((s,i)=><a key={s.image} href={`#service-${s.image}`} className="border border-industrial-grey px-3 py-2 text-xs font-bold hover:bg-industrial-navy hover:text-white transition-colors">{number(i)} / {s.title}</a>)}</div>
          <div className="space-y-16 lg:space-y-24">
            {services.map((s,i)=>{ const Icon=s.icon; return <motion.article {...reveal} id={`service-${s.image}`} key={s.image} className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center border-t border-industrial-grey pt-10 scroll-mt-36">
              <div className={`relative group overflow-hidden lg:col-span-7 ${i%2 ? "lg:order-2" : ""}`}>
                <img src={`/images/services/${s.image}.jpg`} alt={`${s.title} illustration`} loading="lazy" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback="true";e.currentTarget.src=whyRmc;}}} className="w-full h-[280px] sm:h-[400px] lg:h-[460px] object-cover motion-safe:group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute top-0 left-0 bg-industrial-orange px-5 py-3 font-heading font-bold text-2xl">{number(i)}</div><div className="absolute bottom-0 right-0 bg-industrial-navy text-white p-5"><Icon size={28}/></div>
              </div>
              <div className={`lg:col-span-5 ${i%2 ? "lg:order-1" : ""}`}><span className="text-xs font-bold tracking-widest text-[#B45309] uppercase">Service / {number(i)}</span><h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mt-4 mb-5">{s.title}</h2><p className="text-gray-600 leading-relaxed mb-6">{s.description}</p><ul className="border-y border-industrial-grey py-5 space-y-4 mb-7">{s.features.map(f=><li key={f} className="flex gap-3 items-start text-sm font-semibold"><CheckCircle2 size={18} className="text-[#B45309] shrink-0"/>{f}</li>)}</ul><Quote service={s.title}>Enquire About This Service</Quote></div>
            </motion.article>; })}
          </div>
        </div>
      </section>
      <section className="bg-industrial-navy text-white py-16 lg:py-24"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20"><Label n="03" light>Our capabilities</Label><h2 className="font-heading text-4xl lg:text-6xl font-bold tracking-tight mb-12">Built around <span className="text-industrial-orange">your requirements.</span></h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/20">{capabilities.map((c,i)=>{const Icon=c.icon;return <motion.div {...reveal} key={c.title} className="p-6 border-b border-white/20 lg:border-r"><div className="flex justify-between items-center mb-8"><span className="text-industrial-orange text-xs font-bold">{number(i)}</span><Icon className="text-industrial-orange" size={30}/></div><h3 className="font-heading text-xl font-bold mb-3">{c.title}</h3><p className="text-gray-300 text-sm leading-relaxed">{c.text}</p></motion.div>;})}</div></div></section>
      <section className="py-16 lg:py-24"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-10"><motion.div {...reveal} className="lg:col-span-5"><Label n="04">Industries we support</Label><h2 className="font-heading font-bold text-4xl lg:text-5xl tracking-tight mb-6">Strong foundations.<br/><span className="text-[#B45309]">Across industries.</span></h2><p className="text-gray-600 leading-relaxed mb-6">Explore potential applications for ready-mix concrete across different construction sectors.</p><Link to="/projects" className="inline-flex items-center gap-3 font-bold border-b border-industrial-navy pb-2">Explore Applications <ArrowUpRight size={18}/></Link></motion.div><div className="lg:col-span-7 grid sm:grid-cols-2 border-t border-industrial-grey">{industries.map((industry,i)=><motion.div {...reveal} key={industry} className="flex items-center gap-4 border-b border-industrial-grey py-6 pr-4"><span className="text-[#B45309] text-xs font-bold">{number(i)}</span><h3 className="font-heading font-bold text-lg">{industry}</h3></motion.div>)}</div></div></section>
      <section className="bg-white py-16 lg:py-24"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20"><Label n="05">How we work</Label><h2 className="font-heading text-4xl lg:text-5xl font-bold tracking-tight mb-12">From enquiry to delivery.</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">{steps.map((s,i)=>{const Icon=s.icon;return <motion.div {...reveal} key={s.title} className="border-t-2 border-industrial-orange pt-6"><div className="flex items-center justify-between mb-6"><Icon size={28}/><span className="font-heading text-4xl font-bold text-industrial-grey">{number(i)}</span></div><h3 className="font-heading text-2xl font-bold mb-3">{s.title}</h3><p className="text-gray-600 text-sm leading-relaxed">{s.text}</p></motion.div>;})}</div></div></section>
      <section className="bg-industrial-orange py-16 lg:py-20"><div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-8 items-end"><div className="lg:col-span-8"><div className="text-xs font-bold uppercase tracking-widest mb-5">06 — Start your project</div><h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">Let's build a<br/>stronger foundation.</h2><p className="max-w-xl leading-relaxed">Connect with VISAKHA RMC to discuss concrete grades, quantities and delivery requirements for your next project.</p></div><div className="lg:col-span-4"><Quote className="w-full hover:!bg-white"/><a href="tel:+919298755370" className="flex items-center gap-3 mt-6 font-bold"><Phone size={20}/> +91 92987 55370</a><a href="mailto:sattiraju@visakharmc.com" className="block mt-3 text-sm font-semibold break-all">sattiraju@visakharmc.com</a></div></div></section>
    </div>
  );
};
