import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, MapPin, Phone, Mail, Target, Eye, UserRound } from "lucide-react";
import whyRmc from "../assets/whyrmc.jpeg";

const company = {
  name: "VISAKHA READY MIX CONCRETE LLP",
  gstin: "37ABDFV2421Q1ZR",
  phone: "+91 92987 55370",
  email: "sattiraju@visakharmc.com",
  address: "Ground Floor, Ass-41, 1-88, Peddipalem, Near HP Petrol Bunk, Anandapuram, Bheemunipatnam, Visakhapatnam, Andhra Pradesh – 531163, India",
};
const partners = [
  { name: "Sattiraju Merugu", initials: "SM" },
  { name: "Bhooloka Vasupalli", initials: "BV" },
];
const values = [
  { title: "Quality first.", description: "A focus on concrete strength, consistency and durability in every project requirement." },
  { title: "Reliability matters.", description: "Coordinated supply planning and clear communication to support construction schedules." },
  { title: "Integrity in business.", description: "Professional service, transparency and responsible business relationships." },
  { title: "Customer commitment.", description: "Understanding individual project needs and working towards suitable concrete solutions." },
];
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };
const container = "max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20";
const heading = "font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-[-0.05em]";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`;

const SectionLabel = ({ number, children, light = false }) => (
  <div className="flex items-center gap-3 mb-6 text-xs font-bold uppercase tracking-[0.18em]">
    <span className={light ? "text-industrial-orange" : "text-[#B45309]"}>{number}</span>
    <span className={`w-10 h-px ${light ? "bg-white/30" : "bg-industrial-navy/30"}`} />
    <span className={light ? "text-gray-300" : "text-industrial-navy"}>{children}</span>
  </div>
);

export const About = () => (
  <div className="font-body bg-industrial-concrete text-industrial-navy" data-testid="about-page">
    {/* 01 — HERO */}
    <section className="relative bg-grid-pattern bg-grid border-b border-industrial-grey overflow-hidden">
      <div className={`${container} relative py-16 lg:py-24 grid lg:grid-cols-12 gap-8 items-end`}>
        <motion.div {...reveal} className="lg:col-span-8">
          <nav aria-label="Breadcrumb" className="flex gap-3 text-xs font-semibold text-gray-600 mb-10"><Link to="/" className="hover:text-[#B45309]">Home</Link><span>/</span><span aria-current="page">About us</span></nav>
          <SectionLabel number="01">Our story</SectionLabel>
          <h1 className="font-heading font-bold text-[clamp(2.8rem,6vw,6.5rem)] leading-[1.02] tracking-[-0.055em]">More than concrete.<br/><span className="text-[#B45309]">Built on commitment.</span></h1>
        </motion.div>
        <motion.p {...reveal} className="lg:col-span-4 text-gray-600 leading-relaxed lg:border-l lg:border-industrial-grey lg:pl-8">Building strength. Delivering excellence. A quality-focused approach to ready-mix concrete in Visakhapatnam, Andhra Pradesh.</motion.p>
      </div>
    </section>

    {/* 02 — COMPANY OVERVIEW */}
    <section className="py-16 lg:py-24">
      <div className={`${container} grid lg:grid-cols-12 gap-10 lg:gap-16 items-center`}>
        <motion.div {...reveal} className="lg:col-span-6 relative pb-8 pr-5">
          <img src={whyRmc} alt="Ready-mix concrete industry" className="w-full h-[340px] sm:h-[480px] object-cover" />
          <div className="absolute bottom-0 right-0 bg-industrial-navy text-white p-6 sm:p-8 max-w-[280px]">
            <ShieldCheck className="text-industrial-orange mb-4" size={30}/>
            <p className="text-xs uppercase tracking-widest text-gray-300">Registered business</p>
            <h3 className="font-heading text-2xl font-bold mt-2">GST Registered</h3>
            <p className="text-industrial-orange text-sm mt-3 break-all">{company.gstin}</p>
          </div>
        </motion.div>
        <motion.div {...reveal} className="lg:col-span-6">
          <SectionLabel number="02">Who we are</SectionLabel>
          <h2 className={heading}>Strong foundations.<br/><span className="text-[#B45309]">Stronger relationships.</span></h2>
          <p className="text-lg font-semibold mt-7 mb-4">{company.name}</p>
          <p className="text-gray-600 leading-[1.9] mb-5">We are a ready-mix concrete business based in Visakhapatnam, Andhra Pradesh, committed to supporting residential, commercial, industrial and infrastructure construction requirements.</p>
          <p className="text-gray-600 leading-[1.9] mb-8">Our approach centres on quality, consistency, reliable communication and long-term customer relationships. We aim to understand each project's requirements and support customers with suitable concrete solutions.</p>
          <Link to="/services" className="inline-flex items-center gap-6 bg-industrial-navy text-white px-6 py-4 font-bold text-sm hover:bg-industrial-orange hover:text-industrial-navy transition-colors">Explore Our Services <ArrowUpRight size={20}/></Link>
        </motion.div>
      </div>
    </section>

    {/* BUSINESS CREDENTIALS */}
    <section className="bg-industrial-navy text-white">
      <div className={`${container} grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10`}>
        {[ ["01 / CONSTITUTION", "Registered LLP"], ["02 / GSTIN", company.gstin], ["03 / LOCATION", "Visakhapatnam, AP"] ].map(([label, value]) => (
          <div key={label} className="py-7 sm:px-6 first:pl-0"><p className="text-industrial-orange text-xs font-bold tracking-widest mb-3">{label}</p><p className="font-heading text-lg lg:text-xl font-bold break-words">{value}</p></div>
        ))}
      </div>
    </section>

    {/* 03 — VISION & MISSION */}
    <section className="bg-white py-16 lg:py-24">
      <div className={container}>
        <SectionLabel number="03">Our direction</SectionLabel>
        <h2 className={`${heading} mb-10`}>Purpose behind<br/>every foundation.</h2>
        <div className="grid lg:grid-cols-12 gap-0">
          <motion.article {...reveal} className="lg:col-span-7 bg-industrial-navy text-white p-8 sm:p-12 lg:p-16">
            <Eye size={38} strokeWidth={1.5} className="text-industrial-orange mb-10"/>
            <p className="text-industrial-orange text-xs tracking-widest font-bold mb-4">01 / VISION</p>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold mb-5">To build lasting trust.</h3>
            <p className="text-gray-300 leading-relaxed max-w-lg">To become a trusted ready-mix concrete partner, supporting stronger foundations and responsible construction through quality-focused solutions and lasting customer relationships.</p>
          </motion.article>
          <motion.article {...reveal} className="lg:col-span-5 bg-industrial-concrete p-8 sm:p-12 lg:p-16">
            <Target size={38} strokeWidth={1.5} className="text-[#B45309] mb-10"/>
            <p className="text-[#B45309] text-xs tracking-widest font-bold mb-4">02 / MISSION</p>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold mb-5">Deliver with commitment.</h3>
            <p className="text-gray-600 leading-relaxed">To understand project requirements, focus on concrete quality and consistency, coordinate supply and provide professional customer service.</p>
          </motion.article>
        </div>
      </div>
    </section>

    {/* 04 — VALUES */}
    <section className="py-16 lg:py-24">
      <div className={`${container} grid lg:grid-cols-12 gap-10 lg:gap-20`}>
        <motion.div {...reveal} className="lg:col-span-5">
          <SectionLabel number="04">What drives us</SectionLabel>
          <h2 className={heading}>Principles we<br/><span className="text-[#B45309]">build on.</span></h2>
          <p className="text-gray-600 leading-relaxed mt-6">Our values guide the way we approach concrete solutions and customer relationships.</p>
        </motion.div>
        <div className="lg:col-span-7 border-t border-industrial-grey">
          {values.map((value, index) => <motion.article {...reveal} key={value.title} className="group flex gap-6 py-8 border-b border-industrial-grey"><span className="font-heading text-4xl font-bold text-industrial-navy/30 group-hover:text-[#B45309] transition-colors">0{index+1}</span><div><h3 className="font-heading text-2xl font-bold mb-3">{value.title}</h3><p className="text-gray-600 leading-relaxed">{value.description}</p></div></motion.article>)}
        </div>
      </div>
    </section>

    {/* 05 — LEADERSHIP */}
    <section className="bg-white py-16 lg:py-24">
      <div className={container}>
        <SectionLabel number="05">Our leadership</SectionLabel>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"><h2 className={heading}>People behind<br/><span className="text-[#B45309]">the foundation.</span></h2><Link to="/team" className="inline-flex items-center gap-3 font-bold text-sm self-start lg:self-auto border-b border-industrial-navy pb-2">Meet Our Team <ArrowUpRight size={18}/></Link></div>
        <div className="grid sm:grid-cols-2 gap-6">
          {partners.map((partner, index) => <motion.article {...reveal} key={partner.name} className="grid grid-cols-[100px_1fr] sm:grid-cols-[130px_1fr] border border-industrial-grey"><div className="relative bg-industrial-navy bg-grid-pattern flex items-center justify-center min-h-[180px]"><span className="absolute top-3 left-3 text-industrial-orange text-xs font-bold">0{index+1}</span><span className="font-heading text-4xl font-bold text-white">{partner.initials}</span></div><div className="p-5 sm:p-7 flex flex-col justify-center"><UserRound size={22} className="text-[#B45309] mb-4"/><h3 className="font-heading text-xl sm:text-2xl font-bold">{partner.name}</h3><p className="text-[#B45309] text-sm font-semibold mt-2">Designated Partner</p><p className="text-gray-500 text-xs mt-3">Andhra Pradesh, India</p></div></motion.article>)}
        </div>
      </div>
    </section>

    {/* 06 — REGISTERED OFFICE */}
    <section className="bg-industrial-navy text-white py-16 lg:py-24">
      <div className={`${container} grid lg:grid-cols-12 gap-10 lg:gap-16`}>
        <motion.div {...reveal} className="lg:col-span-5"><SectionLabel number="06" light>Business information</SectionLabel><h2 className={heading}>Rooted in<br/><span className="text-industrial-orange">Visakhapatnam.</span></h2><p className="text-gray-300 mt-6 leading-relaxed">Connect with our registered office to discuss your concrete requirements.</p></motion.div>
        <motion.div {...reveal} className="lg:col-span-7 border-t border-white/20">
          <dl>{[["Legal name", company.name],["Business constitution","Limited Liability Partnership (LLP)"],["GSTIN",company.gstin]].map(([label,value])=><div key={label} className="grid sm:grid-cols-3 gap-2 py-5 border-b border-white/20"><dt className="text-gray-400 text-sm">{label}</dt><dd className="sm:col-span-2 font-semibold break-words">{value}</dd></div>)}</dl>
          <div className="flex gap-4 py-6 border-b border-white/20"><MapPin className="text-industrial-orange shrink-0"/><div><h3 className="font-bold mb-2">Registered office</h3><p className="text-gray-300 text-sm leading-relaxed">{company.address}</p><a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-industrial-orange text-sm font-bold mt-4">Get Directions <ArrowUpRight size={16}/></a></div></div>
          <div className="flex flex-col gap-4 pt-6"><a href="tel:+919298755370" className="flex items-center gap-3 hover:text-industrial-orange"><Phone size={19} className="text-industrial-orange"/>{company.phone}</a><a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-industrial-orange break-all"><Mail size={19} className="text-industrial-orange shrink-0"/>{company.email}</a></div>
        </motion.div>
      </div>
    </section>

    {/* 07 — CTA */}
    <section className="bg-industrial-orange relative overflow-hidden">
      <span aria-hidden="true" className="absolute -bottom-20 right-0 text-[240px] font-heading font-bold text-black/5 leading-none pointer-events-none">RMC</span>
      <div className={`${container} relative py-14 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8`}>
        <div><SectionLabel number="07">Build with us</SectionLabel><h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">Your vision.<br/>A stronger foundation.</h2><p className="mt-5 max-w-xl">Connect with VISAKHA RMC to discuss your next construction project.</p></div>
        <Link to="/contact#quotation-form" className="inline-flex items-center justify-between gap-8 bg-industrial-navy text-white px-7 py-5 font-bold hover:bg-white hover:text-industrial-navy transition-colors self-start lg:self-auto">Request a Quote <ArrowUpRight size={23}/></Link>
      </div>
    </section>
  </div>
);
