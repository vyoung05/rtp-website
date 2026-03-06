"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

const highlights = [
  {
    icon: "🎵",
    title: "Music",
    desc: "Hip-hop, Latin, R&B — Miami-inspired sounds",
  },
  {
    icon: "🏈",
    title: "Sports",
    desc: "Unfiltered sports commentary & analysis",
  },
  {
    icon: "🎮",
    title: "Gaming",
    desc: "Live streams & gaming entertainment",
  },
  {
    icon: "🎬",
    title: "Content",
    desc: "Original storytelling & reactions",
  },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.04)_0%,transparent_50%)]" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative max-w-md mx-auto">
              {/* Decorative border */}
              <div className="absolute -inset-2 bg-gradient-to-br from-rtp-red via-rtp-gold to-rtp-red rounded-2xl opacity-30 blur-sm" />
              <div className="absolute -inset-1 bg-gradient-to-br from-rtp-red via-rtp-gold to-rtp-red rounded-2xl opacity-50" />
              <Image
                src="/images/page7_img1_338x512.jpeg"
                alt="C-LoS — Founder of RealTalkProductions Inc"
                width={338}
                height={512}
                className="relative rounded-2xl shadow-2xl w-full object-cover"
              />

              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent rounded-b-2xl">
                <h3 className="font-display text-3xl font-bold text-white">
                  C-LoS
                </h3>
                <p className="text-rtp-gold text-sm font-medium uppercase tracking-wider">
                  Founder & Creator
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-red mb-3">
                The Visionary
              </p>
              <h2 className="section-title">
                About <span className="text-gradient-gold">C-LoS</span>
              </h2>
              <div className="divider mb-8" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed mb-10"
            >
              <p>
                <strong className="text-white">C-LoS</strong> is the creator and founder of
                RealTalkProductions_Inc, a multimedia platform built on creativity, culture,
                and storytelling.
              </p>
              <p>
                Growing up in <strong className="text-rtp-gold">Miami</strong> and
                influenced by a blend of cultures and musical styles, C-LoS developed a
                passion for music, sports, gaming, and content creation. What began as a
                creative outlet has grown into a multi-platform brand that continues to
                expand across entertainment and digital media.
              </p>
              <p>
                Through RealTalkProductions, C-LoS aims to build a space where creativity
                thrives, stories are shared, and communities come together through music,
                sports, and entertainment.
              </p>
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="p-4 rounded-xl bg-rtp-gray/40 border border-white/5 hover:border-rtp-red/20 transition-all duration-300"
                >
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <h4 className="font-display font-bold text-white text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
