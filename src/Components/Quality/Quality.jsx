// QualityAndEquipment.jsx
import React from "react";
import { motion } from "framer-motion";
import {
    FaCheckDouble,
    FaCertificate,
    FaHardHat,
    FaBalanceScale,
    FaCogs,
    FaUserTie,
    FaUsersCog,
    FaTruckMoving,
} from "react-icons/fa";

// apna image path yaha sahi kar lena
import EquipmentImg from "../../Image/jcb.jpg";

const qualityItems = [
    {
        title: "STRICT QUALITY CONTROL",
        desc: "Comprehensive quality management systems monitor every aspect of construction, from materials to workmanship, ensuring consistent excellence.",
        icon: FaCheckDouble,
    },
    {
        title: "APPROVED MATERIALS",
        desc: "We exclusively use materials that meet or exceed industry standards and specifications, sourced from certified vendors with proven track records.",
        icon: FaCertificate,
    },
    {
        title: "SAFETY SUPERVISION",
        desc: "Dedicated safety officers conduct daily site inspections, enforce protective protocols, and maintain a zero‑compromise approach to worker and site safety.",
        icon: FaHardHat,
    },
    {
        title: "REGULATORY COMPLIANCE",
        desc: "Full adherence to building codes, environmental regulations and municipal requirements ensures legal compliance and project integrity.",
        icon: FaBalanceScale,
    },
];

const equipmentItems = [
    {
        title: "MODERN CONSTRUCTION MACHINERY",
        desc: "State‑of‑the‑art equipment including excavators, concrete mixers, cranes and specialized tools that enhance efficiency and precision.",
        icon: FaCogs,
    },
    {
        title: "SKILLED ENGINEERS & SUPERVISORS",
        desc: "Qualified professionals with extensive experience in project management, structural engineering and construction technology.",
        icon: FaUserTie,
    },
    {
        title: "EXPERIENCED WORKFORCE",
        desc: "A dedicated team of trained craftsmen, technicians and labourers committed to delivering superior workmanship on every project.",
        icon: FaUsersCog,
    },
    {
        title: "RELIABLE VENDOR NETWORK",
        desc: "Strategic partnerships with trusted suppliers and subcontractors ensure consistent material quality and service excellence.",
        icon: FaTruckMoving,
    },
];

const container = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: "easeOut", delay: 0.15 * i },
    }),
};

const QualityAndEquipment = () => {
    return (
        <section className="relative overflow-hidden bg-white py-16 sm:py-20">
            {/* soft background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#c7d5f5] blur-3xl opacity-60" />
                <div className="absolute right-[-40px] bottom-[-40px] h-72 w-72 rounded-full bg-[#f5e3b2] blur-3xl opacity-60" />
            </div>

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* 1. QUALITY & SAFETY STANDARDS */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    custom={0}
                    variants={container}
                    className="max-w-3xl text-center mx-auto"
                >
                    <p className="text-[20px] font-bold uppercase tracking-tight">
                        <span className="text-[#064789]">QUALITY &amp;</span>{" "}
                        <span className="text-[#F5C041]">SAFETY STANDARDS</span>
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#012943] tracking-tight">
                        WE BUILD WITH QUALITY, SAFETY AND TRUST
                    </h2>
                    <p className="mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
                        Every Risevo project follows strict quality checks, approved
                        materials and a safety‑first mindset to protect your investment and
                        everyone on site.
                    </p>
                </motion.div>

                <div className="mt-10 grid gap-7 md:grid-cols-2">
                    {qualityItems.map((item, index) => {
                        const Icon = item.icon;
                        const serial = String(index + 1).padStart(2, "0");
                        return (
                            <motion.article
                                key={item.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.25 }}
                                custom={index + 1}
                                variants={container}
                                whileHover={{
                                    y: -6,
                                    boxShadow: "0 18px 40px rgba(15,23,42,0.18)",
                                }}
                                className="group relative overflow-hidden rounded-2xl bg-[#F5F7FB]/90 border border-slate-100 px-5 py-5 sm:px-6 sm:py-6"
                            >
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F5C041]/10 via-transparent to-[#5B86E5]/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <div className="relative flex gap-4">
                                    <div className="mt-1 flex flex-col items-center">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5C041]/15 text-[#F5C041] shadow-sm shadow-amber-200">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <span className="mt-2 rounded-full bg-white px-2 py-[2px] text-[10px] font-semibold text-[#064789] shadow-sm">
                                            {serial}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-[13px] sm:text-[15px] md:text-[16px] font-bold text-[#012943] uppercase tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-[12px] sm:text-[13px] text-slate-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* 2. EQUIPMENT & TECHNICAL STRENGTH */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    custom={3}
                    variants={container}
                    className="mt-16 md:mt-20 max-w-3xl text-center mx-auto"
                >
                    <p className="text-[20px] font-bold uppercase tracking-tight">
                        <span className="text-[#064789]">EQUIPMENT &amp;</span>{" "}
                        <span className="text-[#F5C041]">TECHNICAL STRENGTH</span>
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#012943] tracking-tight">
                        STRONG MACHINERY, STRONGER TEAM
                    </h2>
                    <p className="mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
                        Powered by modern construction machinery, skilled engineers and an
                        experienced workforce, Risevo delivers projects with precision and
                        reliability.
                    </p>
                </motion.div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1.3fr] items-center">
                    {/* Left: Image */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={4}
                        variants={container}
                        className="relative h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden rounded-3xl shadow-xl"
                    >
                        <img
                            src={EquipmentImg}
                            alt="Modern construction equipment at site"
                            className="h-full w-full object-cover transform transition-transform duration-700 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-100">
                            <div>
                                <p className="font-semibold tracking-tight">
                                    MODERN SITE EQUIPMENT
                                </p>
                                <p className="text-[11px] text-slate-200/90">
                                    Excavators • Mixers • Cranes • Compactors
                                </p>
                            </div>
                            <span className="rounded-full bg-[#F5C041] px-3 py-1 text-[10px] font-semibold text-[#012943] shadow">
                                ON‑GROUND STRENGTH
                            </span>
                        </div>
                    </motion.div>

                    {/* Right: Equipment points */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        custom={5}
                        variants={container}
                        className="space-y-5"
                    >
                        {equipmentItems.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    whileHover={{ x: 4 }}
                                    className="flex gap-3 rounded-2xl bg-[#F5F7FB]/90 border border-slate-100 px-4 py-3.5 sm:px-5 sm:py-4"
                                >
                                    <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#064789] shadow-sm shadow-slate-300">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-[13px] sm:text-[15px] font-semibold text-[#012943] uppercase tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1 text-[12px] sm:text-[13px] text-slate-600 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>

                {/* CTA */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={6}
                    variants={container}
                    className="mt-10 flex flex-col items-center gap-3 text-center"
                >
                    <p className="text-[13px] sm:text-[15px] text-slate-700">
                        Ready to start your next project with a partner that values{" "}
                        <span className="font-semibold text-[#F5C041]">
                            quality, safety and technology
                        </span>
                        ?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#064789] px-6 sm:px-8 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-tight text-white shadow-md shadow-slate-500/40 transition hover:-translate-y-0.5 hover:bg-[#053467]"
                    >
                        Contact us today
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default QualityAndEquipment;