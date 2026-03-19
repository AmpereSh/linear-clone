"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const quotes = [
  {
    text: "You just have to use it and you will see, you will just feel it.",
    author: "Gabriel Peal",
    company: "OpenAI",
    href: "/customers/openai",
    initial: "G",
    color: "#10b981",
  },
  {
    text: "Our speed is intense and Linear helps us be action biased.",
    author: "Nik Koblov",
    role: "Head of Engineering",
    company: "Ramp",
    href: "/customers/ramp",
    initial: "N",
    color: "#5e6ad2",
  },
  {
    text: "Linear is excellent, just excellent. It has the right opinions for fast moving teams.",
    author: "Kaz Nejatian",
    company: "Opendoor",
    href: "/customers/opendoor",
    initial: "K",
    color: "#f59e0b",
  },
];

export const Testimonials = () => {
  return (
    <section className="w-full bg-[#000212] py-24 px-6 border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto">
        {/* Quote cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {quotes.map((q, i) => (
            <motion.div
              key={q.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={q.href}
                className="flex flex-col justify-between bg-[#0D0E12] border border-white/[0.06] rounded-2xl p-8 h-full hover:border-white/[0.12] transition-colors block"
              >
                {/* Quote */}
                <p className="text-[16px] text-white/60 leading-relaxed mb-8 flex-1">
                  &ldquo;{q.text}&rdquo;
                </p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold text-white shrink-0"
                    style={{ backgroundColor: q.color + "35", border: `1px solid ${q.color}35` }}
                  >
                    {q.initial}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-white/65">{q.author}</div>
                    <div className="text-[12px] text-white/25">
                      {q.role ? `${q.role}, ` : ""}{q.company}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom: team count + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-[16px] text-white/50 leading-relaxed">
            Linear powers over{" "}
            <span className="text-white/80 font-medium">25,000 product teams.</span>
            <br className="hidden sm:block" />
            {" "}From ambitious startups to major enterprises.
          </p>
          <Link
            href="/customers"
            className="text-[14px] font-medium text-white/40 hover:text-white/70 transition-colors shrink-0 whitespace-nowrap"
          >
            Customer stories →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
