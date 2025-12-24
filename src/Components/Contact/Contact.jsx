// ContactPage.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 * i, ease: "easeOut" },
  }),
};

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#F5F7FB] py-20 md:py-24"
    >
      {/* background shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#c7d5f5] blur-3xl opacity-70" />
        <div className="absolute right-[-40px] bottom-[-40px] h-72 w-72 rounded-full bg-[#d7e1ff] blur-3xl opacity-80" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          {/* ✅ small label – same style as card label */}
          <p className="text-[20px] sm:text-m font-bold uppercase text-[#064789] tracking-tight">
            LET&apos;S CONNECT
          </p>

          <h1 className="mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-extrabold text-[#012943] tracking-tight">
            LET&apos;S BUILD SOMETHING GREAT TOGETHER
          </h1>

          <p className="mt-3 text-[13px] sm:text-[15px] text-slate-600 leading-relaxed">
            Share your requirements, and our team will connect with you to
            discuss the best construction or development solution for your
            project.
          </p>
        </motion.div>

        {/* Content */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1.3fr] items-start">
          {/* Left: Info */}
          <motion.div
            className="relative overflow-hidden rounded-3xl bg-[#012943] text-slate-100 p-6 sm:p-8 shadow-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={1}
            variants={fadeUp}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,192,65,0.22),transparent_55%)]" />
            <div className="relative">
              {/* ✅ label size match with top label */}
              <h2 className="text-[13px] sm:text-sm font-semibold uppercase text-[#F5C041] tracking-tight">
                LET&apos;S CONNECT WITH US
              </h2>

              <p className="mt-3 text-[13px] sm:text-[15px] text-slate-100/90 leading-relaxed">
                Tell us about your residential, commercial, or infrastructure
                project. We’ll get back to you with expert guidance and a clear
                way forward.
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-[15px]">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F5C041]/15 text-[#F5C041]">
                    <FiPhone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-200 tracking-tight">
                      CALL US
                    </p>
                    <a
                      href="tel:+919876543210"
                      className="mt-1 block text-slate-100 hover:text-[#F5C041] transition-colors"
                    >
                      +91 9876543210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F5C041]/15 text-[#F5C041]">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-200 tracking-tight">
                      EMAIL
                    </p>
                    <a
                      href="mailto:info@risevo.com"
                      className="mt-1 block text-slate-100 hover:text-[#F5C041] transition-colors break-all"
                    >
                      info@risevo.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F5C041]/15 text-[#F5C041]">
                    <FiMapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-200 tracking-tight">
                      OFFICE
                    </p>
                    <p className="mt-1 text-slate-100/90">
                      Raipur, Chhattisgarh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F5C041]/15 text-[#F5C041]">
                    <FiClock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-200 tracking-tight">
                      WORKING HOURS
                    </p>
                    <p className="mt-1 text-slate-100/90">
                      Mon – Sat : 10:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-4 text-xs text-slate-300/90">
                Prefer WhatsApp or a direct meeting? Mention it in the message,
                and we’ll plan accordingly.
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="relative rounded-3xl bg-white/95 border border-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.12)] p-6 sm:p-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={2}
            variants={fadeUp}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium uppercase text-[#064789] mb-1.5 tracking-tight">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#5B86E5] focus:bg-white focus:ring-2 focus:ring-[#5B86E5]/30"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase text-[#064789] mb-1.5 tracking-tight">
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#5B86E5] focus:bg-white focus:ring-2 focus:ring-[#5B86E5]/30"
                    placeholder="+91 ..."
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium uppercase text-[#064789] mb-1.5 tracking-tight">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#5B86E5] focus:bg-white focus:ring-2 focus:ring-[#5B86E5]/30"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase text-[#064789] mb-1.5 tracking-tight">
                    PROJECT TYPE
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-[#5B86E5] focus:bg-white focus:ring-2 focus:ring-[#5B86E5]/30"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select project type
                    </option>
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Infrastructure Development</option>
                    <option>Turnkey Solution</option>
                    <option>Renovation / Interiors</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-[#064789] mb-1.5 tracking-tight">
                  PROJECT DETAILS
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none resize-none transition focus:border-[#5B86E5] focus:bg-white focus:ring-2 focus:ring-[#5B86E5]/30"
                  placeholder="Location, plot size, construction type, expected start date..."
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                <p className="text-[11px] sm:text-[12px] text-slate-500">
                  We usually respond within{" "}
                  <span className="font-semibold text-[#064789]">
                    24 working hours
                  </span>{" "}
                  via phone or email.
                </p>
                <motion.button
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#064789] px-6 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-tight text-white shadow-md shadow-slate-500/40 transition hover:bg-[#053467]"
                >
                  SEND MESSAGE
                  <FiArrowRight className="h-4 w-4 text-[#F5C041]" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;