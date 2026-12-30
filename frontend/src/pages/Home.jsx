import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Factory,
  Handshake,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import whyRmc from "../assets/whyrmc.jpeg";

/* ========================================
   COMPANY DATA
======================================== */

const company = {
  name: "VISAKHA RMC",
  legalName: "VISAKHA READY MIX CONCRETE LLP",
  phone: "+91 92987 55370",
  email: "sattiraju@visakharmc.com",
  gstin: "37ABDFV2421Q1ZR",
  location: "Anandapuram, Visakhapatnam",
};

/* ========================================
   SERVICES DATA
======================================== */

const services = [
  {
    title: "Ready-Mix Concrete",
    description:
      "Quality-focused ready-mix concrete solutions designed to meet residential, commercial, industrial and infrastructure construction requirements.",
    image: "/images/services/ready-mix.jpg",
    features: [
      "Project-specific concrete requirements",
      "Strength and consistency",
      "Quality-focused production",
    ],
  },
  {
    title: "Concrete Pumping",
    description:
      "Concrete placement solutions to support efficient construction activities and challenging site requirements.",
    image: "/images/services/pumping.jpg",
    features: [
      "Construction site coordination",
      "Efficient concrete placement",
      "Project-specific requirements",
    ],
  },
  {
    title: "Customized Mix Designs",
    description:
      "Concrete mix solutions tailored to the strength, durability and performance requirements of individual construction projects.",
    image: "/images/services/mix-design.jpg",
    features: [
      "Customized concrete requirements",
      "Performance-focused solutions",
      "Technical coordination",
    ],
  },
  {
    title: "Bulk Concrete Supply",
    description:
      "Concrete supply planning for large-scale construction projects with a focus on consistency and project requirements.",
    image: "/images/services/bulk-supply.jpg",
    features: [
      "Large-scale project requirements",
      "Coordinated production",
      "Supply planning",
    ],
  },
  {
    title: "Quality Assurance",
    description:
      "A quality-focused approach to concrete production, supporting consistency, strength and durability.",
    image: "/images/services/quality.jpg",
    features: [
      "Material quality focus",
      "Concrete consistency",
      "Production monitoring",
    ],
  },
  {
    title: "Transportation & Delivery",
    description:
      "Coordinated transportation and delivery planning to support construction schedules and site requirements.",
    image: "/images/services/delivery.jpg",
    features: [
      "Delivery coordination",
      "Project schedule planning",
      "Construction site support",
    ],
  },
];

/* ========================================
   BRAND STRENGTHS
======================================== */

const strengths = [
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "Focused concrete solutions",
  },
  {
    icon: Truck,
    title: "Reliability",
    description: "Supply and delivery",
  },
  {
    icon: Factory,
    title: "Precision",
    description: "Concrete mix requirements",
  },
  {
    icon: Handshake,
    title: "Trust",
    description: "Customer commitment",
  },
];

/* ========================================
   PROJECT APPLICATIONS
======================================== */

const projects = [
  {
    title: "Residential",
    subtitle: "Building better living spaces",
    image: "/images/projects/residential.jpg",
  },
  {
    title: "Commercial",
    subtitle: "Foundations for business growth",
    image: "/images/projects/commercial.jpg",
  },
  {
    title: "Industrial",
    subtitle: "Supporting industrial development",
    image: "/images/projects/industrial.jpg",
  },
  {
    title: "Infrastructure",
    subtitle: "Building for the next generation",
    image: "/images/projects/infrastructure.jpg",
  },
];

/* ========================================
   WHY CHOOSE US
======================================== */

const advantages = [
  {
    title: "Quality Comes First.",
    description:
      "We focus on strength, durability and consistency to support the concrete requirements of every project.",
  },
  {
    title: "Built Around Your Project.",
    description:
      "We aim to understand your construction requirements and provide suitable concrete solutions.",
  },
  {
    title: "Reliable Supply Planning.",
    description:
      "Coordinated production and delivery planning to support your construction schedules.",
  },
  {
    title: "Relationships Beyond Business.",
    description:
      "We believe in transparent communication, professional service and long-term customer relationships.",
  },
];

/* ========================================
   REUSABLE COMPONENTS
======================================== */

const SectionLabel = ({ number, title, light = false }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="text-industrial-orange text-xs font-bold tracking-widest">
      {number}
    </span>

    <span
      className={`w-10 h-px ${
        light ? "bg-white/30" : "bg-industrial-navy/30"
      }`}
    />

    <span
      className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
        light ? "text-gray-300" : "text-industrial-navy"
      }`}
    >
      {title}
    </span>
  </div>
);

const ProjectImage = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={className}
    onError={(e) => {
      if (e.currentTarget.dataset.fallback) return;

      e.currentTarget.dataset.fallback = "true";
      e.currentTarget.src = whyRmc;
    }}
  />
);

/* ========================================
   HOME PAGE
======================================== */

export const Home = () => {
  const [activeService, setActiveService] = useState(0);

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.65 },
  };

  return (
    <div
      className="bg-industrial-concrete text-industrial-navy font-body"
      data-testid="home-page"
    >
      {/* ========================================
          01. HERO SECTION
      ======================================== */}

      <section
        className="relative bg-industrial-concrete"
        data-testid="hero-section"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[690px]">

          {/* LEFT CONTENT */}

          <div className="relative flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-16 lg:py-20">

            {/* Decorative Vertical Text */}

            <span className="hidden xl:block absolute left-5 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] rotate-180 text-[10px] font-bold tracking-[0.3em] text-gray-400">
              VISAKHA READY MIX CONCRETE LLP
            </span>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <SectionLabel
                number="01"
                title="Built for the future"
              />

              <h1
                className="font-heading font-bold text-[clamp(2.5rem,4.7vw,5.5rem)] leading-[1.02] tracking-[-0.055em] mb-7"
              >
                Building
                <br />
                Strength.
                <br />

                <span className="text-[#D96B0C]">
                  Delivering
                  <br />
                  Excellence.
                </span>
              </h1>

              <p className="text-gray-600 text-base lg:text-lg leading-relaxed max-w-md mb-9">
                Quality-focused ready-mix concrete solutions
                for stronger foundations, ambitious
                construction projects and a better tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-5">

                <Link
                  to="/contact#quotation-form"
                  className="group inline-flex items-center gap-6 bg-industrial-navy hover:bg-industrial-orange hover:text-industrial-navy text-white px-6 py-4 text-sm font-bold transition-colors duration-300"
                >
                  Request a Quote

                  <ArrowUpRight
                    size={21}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </Link>

                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 font-bold text-sm border-b border-industrial-navy pb-1 hover:text-[#D96B0C] hover:border-[#D96B0C] transition-colors"
                >
                  Explore Services

                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

              </div>

              <div className="mt-12 pt-5 border-t border-industrial-navy/[0.15] flex items-center gap-3">

                <MapPin
                  size={17}
                  className="text-[#D96B0C]"
                />

                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                  Visakhapatnam · Andhra Pradesh
                </span>

              </div>

            </motion.div>
          </div>

          {/* RIGHT IMAGE */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative min-h-[400px] lg:min-h-full overflow-hidden group"
          >
            <img
              src={whyRmc}
              alt="Ready-mix concrete production facility"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
            />

            <div className="absolute inset-0 bg-black/[0.15]" />

            {/* Image Number */}

            <div className="absolute top-7 right-7 text-white flex items-center gap-3">

              <span className="w-10 h-px bg-white" />

              <span className="text-xs font-bold tracking-widest">
                01 — 06
              </span>

            </div>

            {/* Floating Industrial Panel */}

            <div className="absolute bottom-0 left-0 bg-industrial-navy text-white p-7 sm:p-9 max-w-[calc(100%_-_4rem)] sm:max-w-[300px]">

              <span className="text-industrial-orange text-[10px] font-bold tracking-[0.2em] uppercase">
                Concrete Solutions
              </span>

              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 mb-3">
                Built to Last.
              </h3>

              <p className="text-gray-300 text-xs leading-relaxed">
                Strong foundations begin with the right
                concrete solutions.
              </p>

            </div>

            {/* Orange Corner */}

            <a href="#about-company" aria-label="Explore our company" className="absolute bottom-0 right-0 bg-industrial-orange w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">

              <ArrowDown
                size={30}
                className="text-industrial-navy"
              />

            </a>

          </motion.div>

        </div>
      </section>

      {/* ========================================
          BRAND STRENGTHS STRIP
      ======================================== */}

      <section
        className="bg-industrial-navy text-white"
        data-testid="stats-section"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 max-w-[1600px] mx-auto">

          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative border-r border-b lg:border-b-0 border-white/10 px-5 sm:px-8 lg:px-10 py-8 lg:py-10 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">

                  <span className="text-industrial-orange text-xs font-bold tracking-widest">
                    0{index + 1}
                  </span>

                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-industrial-orange"
                  />

                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-industrial-orange group-hover:w-full transition-all duration-500" />

              </motion.div>
            );
          })}

        </div>
      </section>

      {/* ========================================
          02. ABOUT COMPANY
      ======================================== */}

      <section
        className="py-20 lg:py-32 bg-industrial-concrete"
        id="about-company"
        data-testid="about-section"
      >
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* LEFT IMAGE */}

            <motion.div
              {...fadeUp}
              className="relative lg:col-span-6 pb-8 pr-5 lg:pr-10"
            >
              <div className="relative h-[360px] sm:h-[460px] lg:h-[560px] overflow-hidden group">

                <img
                  src={whyRmc}
                  alt="Ready-mix concrete operations"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />

                <div className="absolute top-0 left-0 bg-industrial-orange px-5 py-3 text-xs font-bold tracking-widest">
                  THE VISAKHA STANDARD
                </div>

              </div>

              {/* Overlapping Card */}

              <div className="absolute bottom-0 right-0 bg-industrial-navy text-white p-6 sm:p-8 w-[220px] sm:w-[270px]">

                <ShieldCheck
                  size={30}
                  className="text-industrial-orange mb-4"
                />

                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                  Registered Business
                </p>

                <h3 className="text-xl font-bold mb-3">
                  GST Registered
                </h3>

                <p className="text-industrial-orange text-xs font-bold tracking-wider">
                  {company.gstin}
                </p>

              </div>

            </motion.div>

            {/* RIGHT CONTENT */}

            <motion.div
              {...fadeUp}
              className="lg:col-span-6"
            >
              <SectionLabel
                number="02"
                title="Who we are"
              />

              <h2
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.05em] mb-7"
              >
                More than concrete.
                <br />

                <span className="text-[#D96B0C]">
                  Built on commitment.
                </span>
              </h2>

              <p className="text-lg text-industrial-navy font-medium leading-relaxed mb-5">
                Every great structure begins with a
                strong foundation.
              </p>

              <p className="text-gray-600 leading-[1.9] mb-5">
                VISAKHA READY MIX CONCRETE LLP is committed
                to delivering quality-focused ready-mix
                concrete solutions for residential,
                commercial, industrial and infrastructure
                construction requirements.
              </p>

              <p className="text-gray-600 leading-[1.9] mb-8">
                Based in Visakhapatnam, Andhra Pradesh,
                our approach is built around quality,
                consistency, reliable communication and
                long-term customer relationships.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-industrial-navy/[0.15] py-6 mb-8">

                {[
                  "Quality-Focused Solutions",
                  "Customer Commitment",
                  "Reliable Supply Planning",
                  "Registered LLP",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[#D96B0C] flex-shrink-0"
                    />

                    <span className="text-sm font-semibold">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

              <Link
                to="/about"
                className="group inline-flex items-center gap-6 border border-industrial-navy hover:bg-industrial-navy hover:text-white px-6 py-4 font-bold text-sm transition-colors"
              >
                Discover Our Company

                <ArrowUpRight
                  size={19}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================
          03. INTERACTIVE SERVICES SECTION
      ======================================== */}

      <section
        className="py-20 lg:py-28 bg-white"
        data-testid="services-section"
      >
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">

          {/* Heading */}

          <motion.div
            {...fadeUp}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
          >
            <div>
              <SectionLabel
                number="03"
                title="Our expertise"
              />

              <h2
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.05em] leading-[1.08]"
              >
                Concrete for
                <br />

                <span className="text-[#D96B0C]">
                  every ambition.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-gray-600 leading-relaxed">
              Explore concrete solutions designed around
              your construction requirements, from
              foundations to large-scale developments.
            </p>

          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* INTERACTIVE SERVICE LIST */}

            <div className="lg:col-span-7 border-t border-gray-200">

              {services.map((service, index) => {
                const isOpen = activeService === index;

                return (
                  <div
                    key={service.title}
                    className="border-b border-gray-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-content-${index}`}
                      onClick={() =>
                        setActiveService(isOpen ? null : index)
                      }
                      className={`w-full flex items-center gap-4 sm:gap-6 py-6 sm:py-7 text-left transition-colors ${
                        isOpen
                          ? "text-[#D96B0C]"
                          : "text-industrial-navy hover:text-[#D96B0C]"
                      }`}
                    >
                      <span className="text-xs font-bold text-[#D96B0C]">
                        0{index + 1}
                      </span>

                      <h3 className="flex-1 text-lg sm:text-2xl font-bold tracking-tight">
                        {service.title}
                      </h3>

                      <div
                        className={`w-10 h-10 flex items-center justify-center flex-shrink-0 transition-colors ${
                          isOpen
                            ? "bg-industrial-orange text-industrial-navy"
                            : "bg-industrial-concrete text-industrial-navy"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={20} />
                        ) : (
                          <Plus size={20} />
                        )}
                      </div>

                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`service-content-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-8 sm:pl-12 pr-4 pb-7">

                            <p className="text-gray-600 text-sm leading-relaxed mb-5">
                              {service.description}
                            </p>

                            <div className="space-y-3 mb-6">

                              {service.features.map((feature) => (
                                <div
                                  key={feature}
                                  className="flex items-center gap-3"
                                >
                                  <span className="w-1.5 h-1.5 bg-industrial-orange" />

                                  <span className="text-sm text-gray-600">
                                    {feature}
                                  </span>
                                </div>
                              ))}

                            </div>

                            <Link
                              to="/contact#quotation-form"
                              state={{
                                service: service.title,
                              }}
                              className="inline-flex items-center gap-3 text-sm font-bold text-industrial-navy hover:text-[#D96B0C]"
                            >
                              Enquire About This Service

                              <ArrowUpRight size={17} />
                            </Link>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                );
              })}

            </div>

            {/* DYNAMIC SERVICE IMAGE */}

            <div className="lg:col-span-5">

              <div className="relative h-[380px] lg:h-[530px] bg-industrial-concrete overflow-hidden">

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService ?? "default"}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <ProjectImage
                      src={
                        activeService !== null
                          ? services[activeService].image
                          : whyRmc
                      }
                      alt={
                        activeService !== null
                          ? services[activeService].title
                          : "Ready-mix concrete solutions"
                      }
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-white">

                  <span className="text-industrial-orange text-xs font-bold tracking-widest uppercase">
                    Our Expertise
                  </span>

                  <h3 className="text-3xl font-bold tracking-tight mt-3">
                    {activeService !== null
                      ? services[activeService].title
                      : "Concrete Solutions"}
                  </h3>

                </div>

              </div>

              <Link
                to="/services"
                className="group flex items-center justify-between bg-industrial-navy hover:bg-industrial-orange hover:text-industrial-navy text-white p-6 font-bold text-sm transition-colors"
              >
                View All Services

                <ArrowUpRight
                  size={22}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          04. CONSTRUCTION APPLICATIONS
      ======================================== */}

      <section
        className="py-20 lg:py-28 bg-industrial-navy text-white"
        data-testid="featured-projects-section"
      >
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">

          <motion.div
            {...fadeUp}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-12"
          >
            <div>
              <SectionLabel
                number="04"
                title="Construction applications"
                light
              />

              <h2
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.05em]"
              >
                Strong foundations.
                <br />

                <span className="text-industrial-orange">
                  Limitless possibilities.
                </span>
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-4 border-b border-white/40 pb-2 text-sm font-bold hover:text-industrial-orange hover:border-industrial-orange transition-colors self-start lg:self-auto"
            >
              Explore Project Solutions

              <ArrowUpRight size={19} />
            </Link>

          </motion.div>

          {/* ASYMMETRIC PROJECT GRID */}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">

            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className={`group relative overflow-hidden ${
                  index === 0 || index === 3
                    ? "lg:col-span-7"
                    : "lg:col-span-5"
                }`}
              >
                <Link
                  to="/projects"
                  className="block relative h-[300px] sm:h-[380px] lg:h-[420px]"
                >
                  <ProjectImage
                    src={project.image}
                    alt={`${project.title} construction application`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/[0.85] via-black/10 to-transparent" />

                  <div className="absolute top-5 left-5 bg-white/90 text-industrial-navy px-3 py-2 text-xs font-bold">
                    0{index + 1}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">

                    <div>
                      <span className="text-industrial-orange text-[10px] font-bold tracking-widest uppercase">
                        Construction Application
                      </span>

                      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 mb-2">
                        {project.title}
                      </h3>

                      <p className="text-gray-300 text-xs sm:text-sm">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="w-12 h-12 flex-shrink-0 bg-white/[0.15] border border-white/30 group-hover:bg-industrial-orange group-hover:text-industrial-navy flex items-center justify-center transition-colors">

                      <ArrowUpRight size={23} />

                    </div>

                  </div>

                </Link>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* ========================================
          05. WHY CHOOSE VISAKHA RMC
      ======================================== */}

      <section
        className="py-20 lg:py-28 bg-industrial-concrete"
        data-testid="why-choose-section"
      >
        <div className="max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* LEFT HEADING */}

            <motion.div
              {...fadeUp}
              className="lg:col-span-5"
            >
              <div className="lg:sticky lg:top-32">

                <SectionLabel
                  number="05"
                  title="The Visakha advantage"
                />

                <h2
                  className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.05em] mb-7"
                >
                  Why build
                  <br />
                  with{" "}

                  <span className="text-[#D96B0C]">
                    us?
                  </span>
                </h2>

                <p className="text-gray-600 leading-[1.9] mb-8">
                  More than just concrete, we aim to
                  deliver confidence. Our approach is
                  focused on quality, consistency and
                  meaningful customer relationships.
                </p>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-4 text-sm font-bold border-b border-industrial-navy pb-2 hover:text-[#D96B0C] hover:border-[#D96B0C] transition-colors"
                >
                  Learn More About Us

                  <ArrowUpRight size={18} />
                </Link>

              </div>
            </motion.div>

            {/* RIGHT NUMBERED FEATURES */}

            <div className="lg:col-span-7 border-t border-industrial-navy/20">

              {advantages.map((item, index) => (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="group flex gap-5 sm:gap-8 py-8 lg:py-10 border-b border-industrial-navy/20"
                >
                  <span className="text-3xl sm:text-4xl font-bold text-industrial-navy/20 group-hover:text-[#D96B0C] transition-colors">
                    0{index + 1}
                  </span>

                  <div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>

                </motion.div>
              ))}

            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          06. BOLD CONTACT CTA
      ======================================== */}

      <section
        className="relative bg-industrial-orange overflow-hidden"
        data-testid="cta-section"
      >
        {/* Decorative Typography */}

        <span
          aria-hidden="true"
          className="absolute -bottom-24 -right-10 text-[300px] lg:text-[450px] leading-none font-bold text-black/[0.035] select-none pointer-events-none"
        >
          RMC
        </span>

        <div className="relative max-w-[1500px] mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">

            <motion.div
              {...fadeUp}
              className="lg:col-span-8"
            >
              <div className="flex items-center gap-3 mb-7">

                <span className="text-xs font-bold">
                  06
                </span>

                <span className="w-10 h-px bg-industrial-navy" />

                <span className="text-xs font-bold tracking-[0.2em] uppercase">
                  Start Your Project
                </span>

              </div>

              <h2
                className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-[-0.06em] mb-6"
              >
                Let's build something
                <br />

                <span className="text-white">
                  extraordinary.
                </span>
              </h2>

              <p className="text-industrial-navy/80 text-base lg:text-lg max-w-xl leading-relaxed">
                Your vision deserves a strong foundation.
                Connect with VISAKHA RMC to discuss your
                concrete requirements.
              </p>

            </motion.div>

            {/* CONTACT ACTIONS */}

            <motion.div
              {...fadeUp}
              className="lg:col-span-4"
            >
              <Link
                to="/contact#quotation-form"
                className="group flex items-center justify-between gap-4 bg-industrial-navy hover:bg-white hover:text-industrial-navy text-white px-6 py-5 font-bold transition-colors mb-7"
              >
                Request a Quote

                <ArrowUpRight
                  size={25}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

              <a
                href="tel:+919298755370"
                className="flex items-center gap-3 font-bold text-industrial-navy mb-4 hover:text-white transition-colors"
              >
                <Phone size={20} />

                {company.phone}
              </a>

              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 text-sm font-semibold text-industrial-navy hover:text-white transition-colors"
              >
                <Mail size={20} className="flex-shrink-0" />

                <span className="break-all">
                  {company.email}
                </span>
              </a>

            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};