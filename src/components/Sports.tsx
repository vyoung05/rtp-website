"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

export default function Sports() {
  return (
    <SectionWrapper id="sports">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,160,23,0.05)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-rtp-red/5 rounded-3xl blur-2xl" />
              <Image
                src="/images/page4_img1_828x828.jpeg"
                alt="RTP Sports Network Logo"
                width={828}
                height={828}
                className="relative rounded-2xl shadow-2xl glow-red w-full max-w-lg mx-auto"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-gold mb-3">
                Sports Commentary
              </p>
              <h2 className="section-title">
                RTP <span className="text-gradient-red">Sports</span>
                <br />
                <span className="text-white text-3xl md:text-4xl lg:text-5xl">Network</span>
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
                <strong className="text-white">RTP Sports Network</strong> is where sports
                culture meets real conversation.
              </p>
              <p>
                Hosted by <strong className="text-rtp-gold">C-LoS</strong>, this platform
                covers the biggest stories in sports while bringing fans honest reactions,
                breakdowns, and discussions. From football and basketball to major sporting
                events and trending sports topics, RTP Sports Network provides a space where
                fans can engage, debate, and celebrate the games they love.
              </p>
              <p>
                Whether it&apos;s live reactions, commentary, or in-depth discussions, RTP
                Sports Network is built for fans who want sports coverage that feels
                authentic and unfiltered.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              {[
                { label: "Sports", value: "NFL · NBA · More" },
                { label: "Format", value: "Live Takes" },
                { label: "Style", value: "Unfiltered" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-rtp-gray/40 border border-white/5">
                  <div className="text-rtp-red font-display font-bold text-sm md:text-base">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="https://youtube.com/@rtp_sportsnetwork"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Watch on YouTube
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
