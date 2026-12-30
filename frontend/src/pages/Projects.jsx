import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, Truck, Handshake, Factory, Phone } from 'lucide-react';
import whyRmc from '../assets/whyrmc.jpeg';

const applications = [
  { title: 'Residential Construction', category: 'Residential', image: 'residential', description: 'Concrete solutions for homes, apartments and residential foundations.' },
  { title: 'Commercial Developments', category: 'Commercial', image: 'commercial', description: 'Concrete requirements for offices, retail spaces and commercial structures.' },
  { title: 'Industrial Construction', category: 'Industrial', image: 'industrial', description: 'Concrete solutions for industrial buildings, floors and foundations.' },
  { title: 'Infrastructure Development', category: 'Infrastructure', image: 'infrastructure', description: 'Supporting concrete requirements for civil and infrastructure works.' },
  { title: 'High-Rise Buildings', category: 'Commercial', image: 'highrise', description: 'Project-specific concrete requirements for multi-storey developments.' },
  { title: 'Foundation & Structural Works', category: 'Structural', image: 'foundation', description: 'Strength and consistency for foundations and structural construction.' },
];
const categories = ['All', ...new Set(applications.map(item => item.category))];
const commitments = [
  { icon: ShieldCheck, title: 'Quality first.', description: 'A focus on concrete strength, consistency and durability.' },
  { icon: Factory, title: 'Project-specific planning.', description: 'Understanding mix requirements and construction needs.' },
  { icon: Truck, title: 'Coordinated supply.', description: 'Planning production and delivery around site requirements.' },
  { icon: Handshake, title: 'Customer commitment.', description: 'Professional communication throughout your enquiry.' },
];
const Label = ({ number, children, light = false }) => (
  <div className="flex items-center gap-3 mb-6 font-technical text-xs font-bold uppercase tracking-[0.2em]">
    <span className={light ? 'text-industrial-orange' : 'text-[#B45309]'}>{number}</span>
    <span className={`h-px w-10 ${light ? 'bg-white/30' : 'bg-industrial-navy/30'}`} />
    <span>{children}</span>
  </div>
);
const QuoteLink = ({ children = 'Request a Quote', state }) => (
  <Link to="/contact#quotation-form" state={state} className="group inline-flex items-center justify-between gap-6 bg-industrial-navy text-white px-6 py-4 font-bold text-sm hover:bg-industrial-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
    {children}<ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
  </Link>
);

export const Projects = () => {
  const [category, setCategory] = useState('All');
  const reducedMotion = useReducedMotion();
  const filtered = category === 'All' ? applications : applications.filter(item => item.category === category);
  const reveal = reducedMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.55 } };
  return (
    <div className="bg-industrial-concrete text-industrial-navy font-body" data-testid="projects-page">
      <section className="bg-grid-pattern bg-grid border-b border-industrial-grey py-14 lg:py-24" data-testid="projects-hero">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
          <nav aria-label="Breadcrumb" className="flex gap-3 text-sm text-slate-600 mb-10"><Link to="/" className="hover:underline">Home</Link><span>/</span><span aria-current="page">Projects</span></nav>
          <motion.div {...reveal} className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8"><Label number="01">Construction applications</Label><h1 className="font-heading font-bold text-[clamp(2.7rem,6vw,6rem)] leading-[1.03] tracking-[-0.055em]">Strong foundations.<br/><span className="text-[#B45309]">Limitless possibilities.</span></h1></div>
            <div className="lg:col-span-4"><p className="text-slate-600 leading-relaxed mb-6">Explore how ready-mix concrete can support residential, commercial, industrial and infrastructure construction requirements.</p><QuoteLink /></div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 lg:py-24 bg-white" data-testid="projects-gallery">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
          <Label number="02">Explore applications</Label>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold tracking-tight mb-4">Built for every ambition.</h2>
          <p className="text-slate-600 mb-8">Illustrative construction sectors, not a record of completed VISAKHA RMC projects.</p>
          <div role="group" aria-label="Filter construction applications" className="flex flex-wrap gap-2 border-y border-industrial-grey py-4 mb-6">
            {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={`px-4 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 ${category === item ? 'bg-industrial-navy text-white' : 'bg-industrial-concrete hover:bg-industrial-orange'}`}>{item}</button>)}
          </div>
          <p aria-live="polite" className="text-xs uppercase tracking-widest text-slate-600 mb-6">{filtered.length} construction applications</p>
          <motion.div layout={!reducedMotion} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            <AnimatePresence initial={false}>
              {filtered.map((item, index) => <motion.article layout={!reducedMotion} key={item.title} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }} className={`group relative overflow-hidden bg-industrial-navy text-white ${filtered.length === 1 ? 'lg:col-span-12' : index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
                <div className="relative min-h-[360px] lg:min-h-[440px] flex items-end">
                  <img src={`/images/projects/${item.image}.jpg`} alt={`${item.title} illustration`} loading="lazy" onError={event => { if (!event.currentTarget.dataset.fallback) { event.currentTarget.dataset.fallback = 'true'; event.currentTarget.src = whyRmc; event.currentTarget.alt = 'General concrete operations illustration'; } }} className="absolute inset-0 w-full h-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                  <span className="absolute top-5 left-5 bg-industrial-orange text-industrial-navy px-4 py-2 font-technical font-bold text-sm">{String(applications.indexOf(item) + 1).padStart(2, '0')}</span>
                  <div className="relative w-full p-6 sm:p-8"><p className="text-industrial-orange uppercase tracking-widest text-xs font-bold mb-3">{item.category}</p><h3 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-3">{item.title}</h3><p className="text-slate-200 text-sm leading-relaxed max-w-lg mb-5">{item.description}</p><Link to="/contact#quotation-form" state={{ projectType: item.title }} className="inline-flex items-center gap-3 border-b border-white/50 pb-2 text-sm font-bold hover:text-industrial-orange">Discuss this application <ArrowUpRight size={18}/></Link></div>
                </div>
              </motion.article>)}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <section className="bg-industrial-navy text-white py-16 lg:py-24" data-testid="projects-commitment">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-12">
          <motion.div {...reveal} className="lg:col-span-5"><Label number="03" light>Our commitment</Label><h2 className="font-heading text-4xl lg:text-6xl font-bold tracking-tight mb-6">More than concrete.<br/><span className="text-industrial-orange">Built on trust.</span></h2><p className="text-slate-300 leading-relaxed mb-6">Every construction requirement deserves careful planning and a quality-focused approach.</p><Link to="/services" className="inline-flex items-center gap-3 border-b border-white/40 pb-2 font-bold text-sm hover:text-industrial-orange">Explore our services <ArrowUpRight size={18}/></Link></motion.div>
          <div className="lg:col-span-7 border-t border-white/20">{commitments.map(({ icon: Icon, title, description }, index) => <motion.div {...reveal} key={title} className="flex gap-5 items-start border-b border-white/20 py-7"><span className="font-technical text-industrial-orange text-sm font-bold">0{index + 1}</span><div className="flex-1"><h3 className="font-heading text-2xl font-bold mb-2">{title}</h3><p className="text-slate-300 text-sm leading-relaxed">{description}</p></div><Icon className="text-industrial-orange shrink-0" size={28}/></motion.div>)}</div>
        </div>
      </section>
      <section className="bg-industrial-orange py-16 lg:py-24" data-testid="projects-cta">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-8 items-end">
          <motion.div {...reveal} className="lg:col-span-8"><p className="font-technical text-xs font-bold uppercase tracking-widest mb-5">04 — Start your project</p><h2 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight mb-5">Your next project.<br/>A stronger foundation.</h2><p className="max-w-xl leading-relaxed">Connect with VISAKHA RMC to discuss concrete grades, quantities and delivery requirements.</p></motion.div>
          <div className="lg:col-span-4 flex flex-col items-start gap-5"><QuoteLink/><a href="tel:+919298755370" className="inline-flex gap-3 items-center font-bold hover:underline"><Phone size={20}/>+91 92987 55370</a><a href="mailto:sattiraju@visakharmc.com" className="text-sm font-semibold break-all hover:underline">sattiraju@visakharmc.com</a></div>
        </div>
      </section>
    </div>
  );
};
