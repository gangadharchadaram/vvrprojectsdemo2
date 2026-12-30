import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote, Star, MessageCircle, ShieldCheck, Truck, Handshake, Phone } from "lucide-react";

// Add genuine, approved customer feedback here.
// Fields: testimonial_id, client_name, company, message, rating, project, location
const testimonials = [];
const phone = "919298755370";
const feedbackUrl = `https://wa.me/${phone}?text=${encodeURIComponent("Hello VISAKHA RMC, I would like to share my feedback.\n\nName: \nProject / Location: \nRating (1-5): \nFeedback: ")}`;
const commitments = [
  { icon: ShieldCheck, title: "Quality first.", description: "A focus on concrete strength, consistency and project requirements." },
  { icon: Truck, title: "Reliable coordination.", description: "Professional communication around supply and delivery planning." },
  { icon: Handshake, title: "Relationships that last.", description: "Listening to customer requirements and valuing their feedback." },
];
const Label = ({ number, children, light = false }) => (
  <div className="flex items-center gap-3 mb-6 font-technical text-xs font-bold uppercase tracking-widest">
    <span className={light ? "text-industrial-orange" : "text-[#B45309]"}>{number}</span>
    <span className={`h-px w-10 ${light ? "bg-white/30" : "bg-industrial-navy/30"}`} />
    {children}
  </div>
);
export const Testimonials = () => {
  const reduced = useReducedMotion();
  const reveal = reduced ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.55 } };
  return (
    <main className="bg-industrial-concrete text-industrial-navy font-body" data-testid="testimonials-page">
      <section className="bg-grid-pattern bg-grid border-b border-industrial-grey">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600 mb-10"><Link to="/" className="hover:underline">Home</Link> / Testimonials</nav>
          <motion.div {...reveal} className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <Label number="01">Customer voices</Label>
              <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-8xl tracking-[-0.05em] leading-[1.05]">Built on trust.<br/><span className="text-[#B45309]">Driven by feedback.</span></h1>
            </div>
            <p className="lg:col-span-4 text-slate-600 leading-relaxed text-lg">Every customer relationship matters. Your experience helps us understand what works and where we can improve.</p>
          </motion.div>
        </div>
      </section>
      <section className="bg-white py-16 lg:py-28" data-testid="customer-feedback-section">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
          <Label number="02">Customer experiences</Label>
          {testimonials.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-6">
              {testimonials.map((item, index) => (
                <motion.article {...reveal} key={item.testimonial_id || index} className={`border border-industrial-grey p-7 lg:p-10 ${index % 3 === 0 ? "lg:col-span-7 bg-industrial-concrete" : "lg:col-span-5"}`}>
                  <Quote size={44} className="text-industrial-orange mb-6" aria-hidden="true" />
                  {Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5 && <div className="flex gap-1 mb-5" aria-label={`${item.rating} out of 5 stars`}>{Array.from({length: 5}, (_, i) => <Star key={i} size={17} aria-hidden="true" className={i < item.rating ? "fill-industrial-orange text-industrial-orange" : "text-slate-400"} />)}</div>}
                  <blockquote className="font-heading text-2xl leading-relaxed mb-8">{item.message}</blockquote>
                  <div className="border-t border-industrial-grey pt-5"><h3 className="font-heading font-bold text-xl">{item.client_name}</h3>{item.company && <p className="text-slate-600 text-sm">{item.company}</p>}{(item.project || item.location) && <p className="text-slate-600 text-sm mt-2">{[item.project, item.location].filter(Boolean).join(" · ")}</p>}</div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div {...reveal} className="grid lg:grid-cols-12 border border-industrial-grey">
              <div className="lg:col-span-4 bg-industrial-navy text-white p-10 lg:p-16 flex flex-col justify-between min-h-[250px]">
                <span className="text-industrial-orange font-technical text-xs tracking-widest uppercase">Your voice matters</span>
                <Quote size={120} strokeWidth={1} className="text-industrial-orange" aria-hidden="true" />
                <span className="text-sm text-slate-300">VISAKHA RMC / CUSTOMER FEEDBACK</span>
              </div>
              <div className="lg:col-span-8 p-8 sm:p-12 lg:p-16">
                <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight mb-6">Every great relationship begins with trust.</h2>
                <p className="text-slate-600 leading-relaxed max-w-xl mb-4">Customer testimonials will appear here once approved feedback is available.</p>
                <p className="text-slate-600 leading-relaxed max-w-xl mb-8">Worked with VISAKHA RMC? We would love to hear about your experience.</p>
                <a href={feedbackUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-industrial-navy text-white hover:bg-industrial-orange hover:text-industrial-navy px-6 py-4 font-bold transition-colors"><MessageCircle size={20}/> Share Your Feedback <ArrowUpRight size={19}/></a>
              </div>
            </motion.div>
          )}
        </div>
      </section>
      <section className="bg-industrial-navy text-white py-16 lg:py-24">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">
          <Label number="03" light>Our commitment</Label>
          <h2 className="font-heading font-bold text-4xl lg:text-6xl tracking-tight mb-12">More than concrete.<br/><span className="text-industrial-orange">A commitment to you.</span></h2>
          <div className="grid md:grid-cols-3 border-t border-white/20">
            {commitments.map(({icon: Icon, title, description}, i) => <motion.article {...reveal} key={title} className="py-8 md:px-8 border-b md:border-r border-white/20 last:border-r-0"><div className="flex justify-between items-center mb-8 text-industrial-orange"><span className="font-technical text-sm">0{i+1}</span><Icon size={32} strokeWidth={1.5}/></div><h3 className="font-heading text-2xl font-bold mb-4">{title}</h3><p className="text-slate-300 leading-relaxed">{description}</p></motion.article>)}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <motion.div {...reveal} className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-2 gap-10 items-center">
          <div><Label number="04">Share your experience</Label><h2 className="font-heading text-4xl lg:text-6xl font-bold tracking-tight">Your feedback.<br/><span className="text-[#B45309]">Our next step.</span></h2></div>
          <div className="border-l-4 border-industrial-orange pl-6 lg:pl-10"><p className="text-slate-600 leading-relaxed mb-6">Tell us about your project, your experience with our service and any suggestions. The button opens WhatsApp with a feedback template that you can edit and send.</p><a href={feedbackUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 font-bold border-b border-industrial-navy pb-2 hover:text-[#B45309]"><MessageCircle size={20}/> Write a Review <ArrowUpRight size={18}/></a></div>
        </motion.div>
      </section>
      <section className="bg-industrial-orange py-16 lg:py-20">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8"><p className="font-technical text-xs font-bold tracking-widest uppercase mb-5">05 — Start your project</p><h2 className="font-heading font-bold text-4xl sm:text-6xl tracking-tight mb-5">Let's build something<br/>that lasts.</h2><p className="max-w-xl leading-relaxed">Connect with VISAKHA RMC to discuss your concrete requirements.</p></div>
          <div className="lg:col-span-4"><Link to="/contact#quotation-form" className="flex items-center justify-between gap-4 bg-industrial-navy text-white px-6 py-5 font-bold hover:bg-white hover:text-industrial-navy transition-colors mb-5">Request a Quote <ArrowUpRight size={24}/></Link><a href={`tel:+${phone}`} className="flex items-center gap-3 font-bold"><Phone size={20}/> +91 92987 55370</a></div>
        </div>
      </section>
    </main>
  );
};
