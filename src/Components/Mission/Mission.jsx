// VisionMission.jsx
import React, { useEffect, useRef } from "react";
import {
  FaBullseye,
  FaHandshake,
  FaDraftingCompass,
  FaTruckLoading,
} from "react-icons/fa";
import {
  MdOutlineAssignmentTurnedIn,
  MdEngineering,
  MdHealthAndSafety,
  MdAccessTimeFilled,
} from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    title: "PROJECT PLANNING & SURVEY",
    desc: "Comprehensive site analysis, feasibility studies, and detailed planning to establish project scope and requirements.",
    icon: MdOutlineAssignmentTurnedIn,
    color: "#5B86E5",
  },
  {
    title: "DESIGN & ESTIMATION",
    desc: "Architectural planning, engineering design, and accurate cost estimation to align with your budget and vision.",
    icon: FaDraftingCompass,
    color: "#0E9F6E",
  },
  {
    title: "MATERIAL PROCUREMENT",
    desc: "Strategic sourcing of quality materials from trusted suppliers, ensuring best value without compromising standards.",
    icon: FaTruckLoading,
    color: "#F59E0B",
  },
  {
    title: "EXECUTION & SUPERVISION",
    desc: "Expert project management with continuous on‑site supervision to maintain workflow efficiency and quality control.",
    icon: MdEngineering,
    color: "#6366F1",
  },
  {
    title: "QUALITY & SAFETY CHECKS",
    desc: "Regular inspections, testing protocols, and safety audits at every phase to ensure compliance and excellence.",
    icon: MdHealthAndSafety,
    color: "#EF4444",
  },
  {
    title: "TIMELY DELIVERY",
    desc: "Commitment to schedule adherence and punctual project handover, ready for immediate occupancy or operation.",
    icon: MdAccessTimeFilled,
    color: "#14B8A6",
  },
];

const VisionMission = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vision/Mission heading
      gsap.from(".vm-badge, .vm-title, .vm-sub", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".vm-heading",
          start: "top 80%",
        },
      });

      gsap.from(".vm-underline", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".vm-heading",
          start: "top 75%",
        },
      });

      gsap.from(".vm-card-vision", {
        opacity: 0,
        x: -120,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".vm-card-vision",
          start: "top 80%",
        },
      });

      gsap.from(".vm-card-mission", {
        opacity: 0,
        x: 120,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".vm-card-mission",
          start: "top 80%",
        },
      });

      gsap.from(".vm-bg-shape", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
        },
      });

      // Work process heading
      gsap.from(".wp-heading, .wp-sub", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".wp-heading-wrap",
          start: "top 80%",
        },
      });

      // Vertical connector line
      gsap.from(".wp-connector", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".wp-steps-wrapper",
          start: "top 75%",
        },
      });

      // Steps (vertical)
      gsap.from(".wp-step", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".wp-steps-wrapper",
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision-mission"
      className="relative overflow-hidden bg-[#F5F7FB] py-16 sm:py-20"
    >
      {/* background shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="vm-bg-shape absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#c7d5f5] blur-3xl opacity-70" />
        <div className="vm-bg-shape absolute right-[-40px] bottom-[-40px] h-72 w-72 rounded-full bg-[#d7e1ff] blur-3xl opacity-80" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision & Mission Heading */}
        <div className="vm-heading text-center max-w-3xl mx-auto">
           <p className="vm-badge inline-flex items-center justify-center rounded-full border border-[#8EA9FF]/50 bg-white/80 px-4 py-1 text-[20px] font-bold uppercase text-[#064789] tracking-tight">
    VISION & MISSION
  </p>
          <h2 className="vm-title mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064789] tracking-tight">
            DRIVING EVERY PROJECT WITH PURPOSE
          </h2>

          <p className="vm-sub mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
            Risevo is guided by a clear{" "}
            <span className="font-semibold text-[#F5C041]">VISION</span> and a
            strong <span className="font-semibold text-[#F5C041]">MISSION</span>{" "}
            to deliver reliable construction that stands the test of time.
          </p>

          <div className="vm-underline mx-auto mt-5 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#F5C041] via-[#5B86E5] to-[#F5C041]" />
        </div>

        {/* Vision & Mission Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Vision */}
          <div className="vm-card-vision relative overflow-hidden rounded-2xl bg-white/95 border border-slate-100 shadow-lg p-6 sm:p-8 group">
            <div className="absolute inset-0 opacity-0 pointer-events-none bg-gradient-to-br from-[#5B86E5]/10 via-transparent to-[#F5C041]/15 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex flex-col h-full">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5C041]/15 text-[#F5C041] ring-1 ring-[#F5C041]/40">
                  <FaBullseye className="h-5 w-5" />
                </div>
                <span className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#064789]">
                  OUR VISION
                </span>
              </div>

              <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#064789] tracking-tight">
                TO BE A TRUSTED NAME IN QUALITY CONSTRUCTION
              </h3>

              <p className="mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
                To become a trusted name synonymous with quality construction,
                recognized for{" "}
                <span className="font-semibold text-[#F5C041]">
                  integrity, innovation, and excellence
                </span>{" "}
                in every project we deliver across residential, commercial, and
                infrastructure sectors.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="vm-card-mission relative overflow-hidden rounded-2xl bg-white/95 border border-slate-100 shadow-lg p-6 sm:p-8 group">
            <div className="absolute inset-0 opacity-0 pointer-events-none bg-gradient-to-br from-[#F5C041]/18 via-transparent to-[#5B86E5]/15 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex flex-col h-full">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5B86E5]/12 text-[#5B86E5] ring-1 ring-[#5B86E5]/45">
                  <FaHandshake className="h-5 w-5" />
                </div>
                <span className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#064789]">
                  OUR MISSION
                </span>
              </div>

              <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#064789] tracking-tight">
                TO DELIVER DURABLE, TRANSPARENT SOLUTIONS
              </h3>

              <p className="mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
                To deliver{" "}
                <span className="font-semibold text-[#F5C041]">
                  durable, cost‑effective
                </span>{" "}
                construction solutions that exceed client expectations while
                ensuring complete transparency, superior workmanship, and
                lasting client satisfaction throughout every phase of
                development.
              </p>
            </div>
          </div>
        </div>

        {/* OUR PROVEN WORK PROCESS – VERTICAL TIMELINE (MODERN CONTAINER) */}
        <div className="mt-18 md:mt-20">
          {/* Heading (bigger) */}
          <div className="wp-heading-wrap text-center max-w-3xl mx-auto">
            <h3 className="wp-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064789] tracking-tight">
              OUR PROVEN WORK PROCESS
            </h3>
            <p className="wp-sub mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
              A systematic, transparent approach ensures every project
              progresses smoothly from initial planning to successful
              completion.
            </p>
          </div>

          {/* Vertical timeline inside heavy container */}
          <div className="mt-10 wp-steps-wrapper relative rounded-3xl bg-white/95 border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.22)] px-5 sm:px-8 lg:px-10 py-8 sm:py-10 overflow-hidden">
            {/* inner gradient glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F5C041]/8 via-transparent to-[#5B86E5]/10" />

            {/* vertical line */}
            <div className="wp-connector absolute left-6 sm:left-7 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#F5C041] via-[#5B86E5] to-[#F5C041] opacity-70" />

            <div className="relative space-y-7 sm:space-y-8">
              {processSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="wp-step relative pl-16 sm:pl-24 group cursor-pointer"
                  >
                    {/* icon on line */}
                    <div className="absolute left-0 sm:left-1 top-2 flex flex-col items-center">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full text-white text-base shadow-md shadow-slate-400/40 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5"
                        style={{ backgroundColor: step.color }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* content card – BIG BOLD HEADING */}
                    <div className="rounded-2xl bg-slate-50/70 border border-transparent px-4 py-3 sm:px-5 sm:py-4 transition-all duration-300 group-hover:bg-[#F5F7FB] group-hover:border-[#F5C041]/70 group-hover:shadow-[0_10px_30px_rgba(15,23,42,0.18)]">
                      <h4 className="text-sm sm:text-base md:text-lg font-bold text-[#012943] uppercase tracking-tight">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-[12px] sm:text-[13px] text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* small glow (cursor-feel) */}
                    <span className="pointer-events-none absolute -right-4 top-4 h-7 w-7 rounded-full bg-[#F5C041]/25 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;