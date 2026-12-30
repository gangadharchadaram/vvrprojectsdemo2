import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, ArrowUpRight, ArrowUp, MessageCircle } from "lucide-react";
import logo from "../assets/logo.png";

const company = {
  name: "VISAKHA READY MIX CONCRETE LLP",
  phone: "+91 92987 55370",
  email: "sattiraju@visakharmc.com",
  gstin: "37ABDFV2421Q1ZR",
  address: "Ground Floor, Ass-41, 1-88, Peddipalem, Near HP Petrol Bunk, Anandapuram, Bheemunipatnam, Visakhapatnam, Andhra Pradesh – 531163, India",
};
const links = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Projects", "/projects"], ["Team", "/team"],
  ["Testimonials", "/testimonials"], ["Contact", "/contact"],
];
const services = ["Ready-Mix Concrete", "Concrete Pumping", "Customized Mix Designs", "Bulk Concrete Supply", "Quality Assurance", "Transportation & Delivery"];
const whatsapp = "https://wa.me/919298755370?text=" + encodeURIComponent("Hello VISAKHA RMC, I would like to enquire about concrete solutions.");
const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address);

export const Layout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-industrial-concrete text-industrial-navy font-body">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-50 bg-white border-b border-industrial-grey">
        <div className="hidden md:block bg-industrial-navy text-white">
          <div className="max-w-[1600px] mx-auto px-6 xl:px-12 h-9 flex items-center justify-between text-[11px] font-medium">
            <a href={maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-industrial-orange"><MapPin size={13} className="text-industrial-orange" /> Anandapuram, Visakhapatnam</a>
            <div className="flex items-center gap-6">
              <a href="tel:+919298755370" className="flex items-center gap-2 hover:text-industrial-orange"><Phone size={13} />{company.phone}</a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-industrial-orange"><Mail size={13} />{company.email}</a>
            </div>
          </div>
        </div>
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-5 px-5 sm:px-8 xl:px-12 h-20">
          <Link to="/" aria-label="VISAKHA RMC home" onClick={() => setMenuOpen(false)} className="shrink-0">
            <img src={logo} alt="VISAKHA RMC" className="h-14 sm:h-16 w-auto max-w-[180px] object-contain" />
          </Link>
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7 self-stretch">
            {links.map(([label, path], index) => (
              <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => `relative flex items-center gap-1.5 text-xs font-bold whitespace-nowrap transition-colors hover:text-[#D96B0C] ${isActive ? "text-[#D96B0C]" : "text-industrial-navy"}`}>
                {({ isActive }) => <>{isActive && <span className="text-[9px] font-technical">0{index + 1}</span>}{label}{isActive && <span className="absolute bottom-0 inset-x-0 h-[3px] bg-industrial-orange" />}</>}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact#quotation-form" className="hidden xl:inline-flex shrink-0 items-center gap-4 bg-industrial-navy text-white px-5 py-4 text-xs font-bold hover:bg-industrial-orange hover:text-industrial-navy transition-colors">Request a Quote <ArrowUpRight size={18} /></Link>
          <div className="xl:hidden flex items-center gap-3">
            <a href="tel:+919298755370" aria-label="Call VISAKHA RMC" className="p-3 border border-industrial-grey"><Phone size={19} /></a>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className="p-3 bg-industrial-navy text-white">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="xl:hidden absolute top-full inset-x-0 bg-industrial-concrete border-t border-industrial-grey shadow-industrial overflow-hidden">
            <div className="max-h-[65vh] overflow-y-auto px-6 py-5">
              {links.map(([label, path], index) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => `flex items-center gap-4 border-b border-industrial-grey py-4 font-heading text-xl font-bold ${isActive ? "text-[#D96B0C]" : "text-industrial-navy"}`}><span className="text-xs text-[#D96B0C]">0{index + 1}</span>{label}<ArrowUpRight size={18} className="ml-auto" /></NavLink>)}
              <Link to="/contact#quotation-form" onClick={() => setMenuOpen(false)} className="mt-5 flex justify-between items-center bg-industrial-navy text-white p-4 font-bold">Request a Quote <ArrowUpRight size={20} /></Link>
            </div>
          </motion.nav>}
        </AnimatePresence>
      </header>
      <main id="main-content" className="flex-1">{children}</main>
      <footer className="bg-industrial-navy text-white">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-12 xl:px-20 pt-14 lg:pt-20">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/20 pb-8">
            <div><p className="text-industrial-orange text-xs font-bold tracking-[0.2em] uppercase mb-3">Built for the future</p><h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight">Building strength.<br />Delivering excellence.</h2></div>
            <Link to="/contact#quotation-form" className="inline-flex items-center gap-6 bg-industrial-orange text-industrial-navy px-6 py-4 font-bold text-sm hover:bg-white transition-colors">Start a conversation <ArrowUpRight size={21} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block bg-white p-3 mb-5"><img src={logo} alt="VISAKHA RMC" className="h-16 w-auto object-contain" /></Link>
              <h3 className="font-heading text-lg font-bold mb-3">{company.name}</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">Quality-focused ready-mix concrete solutions for stronger foundations and a better tomorrow.</p>
              <p className="text-xs text-industrial-orange font-bold">GSTIN: {company.gstin}</p>
            </div>
            <div className="lg:col-span-2"><h3 className="text-xs font-bold uppercase tracking-widest text-industrial-orange mb-5">01 / Explore</h3><nav aria-label="Footer navigation" className="space-y-3">{links.map(([label,path]) => <Link key={path} to={path} className="block text-sm text-gray-300 hover:text-white">{label}</Link>)}</nav></div>
            <div className="lg:col-span-3"><h3 className="text-xs font-bold uppercase tracking-widest text-industrial-orange mb-5">02 / Expertise</h3><div className="space-y-3">{services.map(service => <Link key={service} to="/services" className="block text-sm text-gray-300 hover:text-white">{service}</Link>)}</div></div>
            <div className="lg:col-span-3 min-w-0"><h3 className="text-xs font-bold uppercase tracking-widest text-industrial-orange mb-5">03 / Get in touch</h3><address className="not-italic text-sm text-gray-300 space-y-4"><a href="tel:+919298755370" className="flex gap-3 hover:text-white"><Phone size={17} className="shrink-0 text-industrial-orange" />{company.phone}</a><a href={`mailto:${company.email}`} className="flex gap-3 hover:text-white"><Mail size={17} className="shrink-0 text-industrial-orange" /><span className="break-all">{company.email}</span></a><div className="flex gap-3 leading-relaxed"><MapPin size={18} className="shrink-0 text-industrial-orange" /><span>{company.address}</span></div></address><a href={maps} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center mt-5 text-xs font-bold text-industrial-orange">Get directions <ArrowUpRight size={15} /></a></div>
          </div>
          <div aria-hidden="true" className="overflow-hidden select-none pointer-events-none font-heading font-bold leading-[0.85] tracking-[-0.07em] text-[clamp(2.5rem,11vw,11rem)] whitespace-nowrap text-white/10">VISAKHA RMC</div>
          <div className="border-t border-white/20 py-6 flex flex-wrap justify-between items-center gap-4 text-xs text-gray-400"><p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 hover:text-white">Back to top <ArrowUp size={16} /></button></div>
        </div>
      </footer>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contact VISAKHA RMC on WhatsApp" className="fixed bottom-5 right-5 z-40 group flex items-center gap-3 bg-[#128C7E] text-white p-4 shadow-elevated hover:bg-[#075E54] transition-colors rounded-full"><span className="hidden sm:group-hover:block text-xs font-bold">Chat with us</span><MessageCircle size={24} /></a>
    </div>
  );
};
