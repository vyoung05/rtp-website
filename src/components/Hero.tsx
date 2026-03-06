"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

export default function Hero() {
  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-rtp" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,30,58,0.08)_0%,transparent_70%)]" />

      <div className="section-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-rtp-red/10 rounded-3xl blur-2xl" />
              <Image
                src="/images/page2_img1_1000x1000.png"
                alt="RealTalkProductions Inc Logo"
                width={350}
                height={350}
                priority
                className="relative rounded-2xl shadow-2xl glow-red w-[250px] h-[250px] md:w-[350px] md:h-[350px]"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 whitespace-nowrap">
                <span className="text-gradient-red">RealTalk</span>
                <span className="text-white">Productions</span>
                <span className="text-gradient-gold">_Inc</span>
              </h1>

              <div className="divider mx-auto lg:mx-0 mb-6" />

              <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-gold mb-8">
                Music · Sports · Gaming · Entertainment
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              <p>
                <strong className="text-white">RealTalkProductions_Inc (RTP_INC)</strong> is
                an independent multimedia brand founded by creator and artist{" "}
                <strong className="text-rtp-gold">C-LoS</strong>. Built on creativity,
                culture, and authentic storytelling, RTP brings together music, sports
                commentary, gaming, and original entertainment under one platform.
              </p>
              <p>
                From producing music through RTP Legacy, to breaking down the world of
                sports on RTP Sports Network, RealTalkProductions is designed to be a hub
                where passion meets creativity. The mission is simple: create real
                conversations, real entertainment, and real opportunities for creators and
                fans alike.
              </p>
              <p>
                Whether it&apos;s music releases, live streams, sports discussions, or
                original storytelling projects, RTP continues to grow as a space where
                culture, community, and creativity collide.
              </p>
              <p className="text-white font-semibold italic text-xl mt-6">
                Welcome to the world of RealTalkProductions_Inc — where the conversation
                is always real.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a href="#legacy" className="btn-primary">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
                Explore Music
              </a>
              <a href="#contact" className="btn-outline">
                Collaborate With Us
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
