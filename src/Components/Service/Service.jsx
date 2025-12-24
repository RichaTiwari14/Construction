// ConstructionServices.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaHome, FaBuilding, FaRoad, FaTools } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const services = [
  {
    title: "RESIDENTIAL CONSTRUCTION",
    highlight: "Residential",
    description:
      "Custom homes, villas, apartments, and housing developments built to the highest standards of quality and comfort.",
    icon: FaHome,
    cta: "View Residential Work",
  },
  {
    title: "COMMERCIAL CONSTRUCTION",
    highlight: "Commercial",
    description:
      "Office buildings, retail spaces, and commercial complexes designed for modern business needs and efficiency.",
    icon: FaBuilding,
    cta: "View Commercial Work",
  },
  {
    title: "INFRASTRUCTURE DEVELOPMENT",
    highlight: "Infrastructure",
    description:
      "Roads, drainage systems, utilities, and municipal projects that strengthen community foundations.",
    icon: FaRoad,
    cta: "Explore Infrastructure",
  },
  {
    title: "TURNKEY SOLUTIONS",
    highlight: "Turnkey",
    description:
      "Complete project management from concept to completion with finishing and maintenance support.",
    icon: FaTools,
    cta: "Discover Turnkey Model",
  },
];

const container = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.18 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ConstructionServices = () => {
  return (
    <section
      id="service"
      className="relative overflow-hidden bg-[#F5F7FB] py-16 sm:py-20"
    >
      {/* subtle blue glow background */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -left-20 top-0 h-52 w-52 rounded-full bg-[#c7d5f5] blur-3xl" />
        <div className="absolute right-[-40px] bottom-[-40px] h-64 w-64 rounded-full bg-[#d7e1ff] blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-2xl mx-auto"
        >
       <motion.p
  variants={card}
  className="inline-flex items-center justify-center rounded-full border border-[#8EA9FF]/40 bg-white/80 px-4 py-1 text-[20px] font-bold uppercase text-[#064789] tracking-tight"
>
  Core Services
</motion.p>

          <motion.h2
            variants={card}
            className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064789]"
          >
            EXPERTISE FOR EVERY{" "}
            <span className="text-[#F5C041]">CONSTRUCTION STAGE</span>
          </motion.h2>

          <motion.p
            variants={card}
            className="mt-3 text-sm sm:text-base text-gray-600"
          >
            Risevo delivers end‑to‑end solutions from individual homes to
            large‑scale infrastructure, with a strong focus on{" "}
            <span className="font-semibold text-[#F5C041]">
              quality, safety
            </span>{" "}
            and on‑time delivery.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-10 grid gap-7 md:grid-cols-2"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={card}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 18px 45px rgba(15, 23, 42, 0.25)",
                }}
                transition={{ type: "spring", stiffness: 230, damping: 18 }}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-md"
              >
                {/* hover gradient line on top */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F5C041] via-[#5B86E5] to-[#F5C041] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="shrink-0">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C041]/10 text-[#F5C041] ring-1 ring-[#F5C041]/40">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#064789]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* CTA button */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#064789] px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-sm shadow-slate-500/40 transition hover:bg-[#053467]"
                  >
                    {service.cta}
                    <FiArrowRight className="h-4 w-4 text-[#F5C041]" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ConstructionServices;