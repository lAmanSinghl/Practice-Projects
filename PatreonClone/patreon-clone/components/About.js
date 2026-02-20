"use client"
import React from "react";
import { motion } from "framer-motion";
import { Heart, Users, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5 },
  }),
};

const About = () => {
  return (
    <main className="min-h-screen px-6 md:px-16 py-16 space-y-24">
      {/* HERO */}
      <section className="text-center max-w-4xl mx-auto">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-5xl font-extrabold mb-6"
        >
          About Fundify
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="text-lg text-zinc-700 leading-relaxed mb-8"
        >
          Fundify connects creators and supporters through simple, meaningful
          contributions — empowering creativity to grow worldwide.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="flex flex-wrap justify-center gap-4"
        >
        </motion.div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <Heart />,
            title: "Creator First",
            desc: "Built to prioritize creator independence and growth.",
          },
          {
            icon: <Users />,
            title: "Community Powered",
            desc: "Fans directly support the people they believe in.",
          },
          {
            icon: <ShieldCheck />,
            title: "Secure & Transparent",
            desc: "Payments handled safely with full clarity.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="p-8 rounded-2xl border shadow-sm hover:shadow-lg transition bg-white"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="font-bold mb-2">{item.title}</h3>
            <p className="text-zinc-600">{item.desc}</p>
          </motion.div>
        ))}
      </section>
 <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
      {/* TIMELINE */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Our Journey
        </h2>

        <div className="space-y-8 border-l pl-6">
          {[
            {
              year: "Idea",
              text: "Fundify started with a vision to simplify creator funding.",
            },
            {
              year: "Build",
              text: "We designed tools focused on fairness and ease.",
            },
            {
              year: "Launch",
              text: "Creators began connecting with supporters worldwide.",
            },
            {
              year: "Future",
              text: "Expanding features to empower more creators globally.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <h4 className="font-semibold">{step.year}</h4>
              <p className="text-zinc-600">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
 <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Creator Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "Fundify helped me turn my passion into sustainable support.",
              name: "Indie Artist",
            },
            {
              quote:
                "The direct connection with supporters is incredible.",
              name: "Game Developer",
            },
            {
              quote:
                "Simple, fast, and creator-friendly — exactly what I needed.",
              name: "Educator",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="p-8 rounded-2xl border shadow-sm bg-white"
            >
              <Sparkles className="mb-4" />
              <p className="italic text-zinc-700 mb-4">“{t.quote}”</p>
              <p className="font-semibold">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          Ready to grow with Fundify?
        </h2>
        <p className="text-zinc-600 mb-8">
          Join creators and supporters building meaningful connections.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
            <Link href="/login">
          <button className="bg-black text-white px-8 py-3 rounded-xl font-semibold border hover:bg-white hover:text-black transition">
            Join Fundify
          </button>
 </Link>
        </div>
      </section>
    </main>
  );
};

export default About;