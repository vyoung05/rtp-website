"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

const streamLinks = [
  {
    name: "YouTube Gaming",
    url: "https://www.youtube.com/@RTP_GAMING_Clips",
    color: "bg-[#FF0000] hover:bg-[#ff2222]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitch",
    url: "https://www.twitch.tv/realtalkproductions",
    color: "bg-[#9146FF] hover:bg-[#a86bff]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
      </svg>
    ),
  },
  {
    name: "Patreon",
    url: "https://www.patreon.com/RealTalkProductions",
    color: "bg-[#FF424D] hover:bg-[#ff5c65]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.386.524c-4.764 0-8.64 3.876-8.64 8.64 0 4.75 3.876 8.613 8.64 8.613 4.75 0 8.614-3.864 8.614-8.613C24 4.4 20.136.524 15.386.524zM.003 23.537h4.22V.524H.003z" />
      </svg>
    ),
  },
];

export default function Gaming() {
  return (
    <SectionWrapper id="gaming">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(145,70,255,0.04)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-gold mb-3">
            Live Entertainment
          </p>
          <h2 className="section-title">
            <span className="text-gradient-red">Gaming</span> &{" "}
            <span className="text-gradient-gold">Streams</span>
          </h2>
          <div className="divider mx-auto" />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* RTP Gaming */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card"
          >
            <div className="relative mb-6">
              <Image
                src="/images/page5_img1_1024x1024.jpeg"
                alt="RTP Gaming Logo"
                width={512}
                height={512}
                className="rounded-xl w-full max-w-sm mx-auto"
              />
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
              RTP Gaming
            </h3>

            <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
              <p>
                <strong className="text-white">RTP Gaming</strong> is the live streaming
                and gaming entertainment branch of RealTalkProductions_Inc.
              </p>
              <p>
                From story-driven adventures to competitive gameplay, RTP Gaming brings
                viewers into immersive gaming experiences while building a community around
                fun, entertainment, and shared moments.
              </p>
              <p>
                Streaming titles across multiple genres, RTP Gaming combines gameplay,
                commentary, and personality to create streams that feel like hanging out
                with friends while exploring the worlds of gaming.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {streamLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${link.color}`}
                >
                  {link.icon}
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* RealTalkReacts / Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card"
          >
            <div className="relative mb-6">
              <Image
                src="/images/page6_img1_1365x768.jpeg"
                alt="RealTalkReacts / RealTalkBreakdown Logo"
                width={683}
                height={384}
                className="rounded-xl w-full"
              />
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
              RealTalk<span className="text-rtp-red">Reacts</span> &{" "}
              <span className="text-rtp-gold">Breakdown</span>
            </h3>

            <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
              <p>
                <strong className="text-white">RealTalkReacts</strong> and{" "}
                <strong className="text-white">RealTalkBreakdown</strong> are the
                conversation-driven segments of RealTalkProductions. These shows focus on
                reactions, discussions, and deeper dives into trending topics across
                entertainment, sports, and culture.
              </p>
              <p>
                Instead of surface-level commentary, RealTalk content aims to explore
                perspectives, share honest thoughts, and spark real conversations with the
                audience. It&apos;s about reacting, reflecting, and breaking things down —
                the RealTalk way.
              </p>
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "🎭", text: "Reactions" },
                { icon: "🔥", text: "Hot Takes" },
                { icon: "🎯", text: "Deep Dives" },
                { icon: "💬", text: "Real Talk" },
              ].map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5"
                >
                  <span className="text-xl">{feature.icon}</span>
                  <span className="text-sm font-medium text-gray-300">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
