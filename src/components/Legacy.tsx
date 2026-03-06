"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

const platforms = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/artist/3oGerl0t1TKDGJJgsTu57y?si=CiyWdMLtQS-9V_bePaR_LQ",
    color: "bg-[#1DB954] hover:bg-[#1ed760]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/us/artist/c-los/1855729289",
    color: "bg-[#FA243C] hover:bg-[#ff3b52]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.042-1.8-.335-2.22-1.09-.466-.837-.2-1.98.582-2.54.37-.266.8-.416 1.245-.498.48-.09.964-.155 1.444-.24.213-.04.413-.108.548-.307.076-.117.112-.25.114-.39V9.752c0-.184-.04-.3-.207-.35-.2-.058-.404-.094-.608-.13l-3.647-.672c-.02-.004-.042-.003-.065-.003v7.734c.002.39-.05.773-.228 1.13-.293.593-.77.96-1.4 1.13-.358.097-.722.148-1.09.16-.96.028-1.79-.375-2.18-1.14-.43-.843-.13-1.965.644-2.505.36-.25.77-.39 1.2-.468.457-.082.917-.145 1.375-.228.247-.044.478-.126.627-.35.068-.103.104-.227.105-.35l.002-8.577c0-.288.076-.507.326-.67.135-.088.284-.14.44-.167l5.102-.932c.252-.046.504-.088.76-.1.28-.015.45.122.474.404.004.063.003.126.003.19v5.747z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@c-los_rtplegacy?si=JDOw7FGiexfMrFPA",
    color: "bg-[#FF0000] hover:bg-[#ff2222]",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Legacy() {
  return (
    <SectionWrapper id="legacy">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,30,58,0.06)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-red mb-3">
                Music Division
              </p>
              <h2 className="section-title">
                RTP <span className="text-gradient-gold">Legacy</span>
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
                <strong className="text-white">RTP Legacy</strong> is the music division of
                RealTalkProductions_Inc, dedicated to creating and showcasing original music
                that blends culture, storytelling, and authentic expression.
              </p>
              <p>
                Led by artist <strong className="text-rtp-gold">C-LoS</strong>, RTP Legacy
                explores multiple sounds including hip-hop, Latin rhythms, R&B, and
                genre-blending productions inspired by Miami&apos;s diverse musical roots.
                Each release represents more than just a song — it&apos;s a story, a memory,
                and a piece of the journey.
              </p>
              <p>
                Through RTP Legacy, RealTalkProductions_Inc aims to build a catalog of music
                that celebrates culture, honors inspiration, and leaves a lasting legacy.
              </p>
            </motion.div>

            {/* Platform Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {platforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-3 text-white font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${platform.color}`}
                >
                  {platform.icon}
                  {platform.name}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Logo + Spotify Embed */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-rtp-gold/5 rounded-3xl blur-2xl" />
              <Image
                src="/images/page3_img1_1432x955.jpeg"
                alt="RTP Legacy Logo"
                width={716}
                height={478}
                className="relative rounded-2xl shadow-2xl glow-gold w-full"
              />
            </motion.div>

            {/* Spotify Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
            >
              <p className="text-sm font-display uppercase tracking-widest text-rtp-gold mb-4">
                Now Streaming
              </p>
              <iframe
                style={{ borderRadius: "12px" }}
                src="https://open.spotify.com/embed/artist/3oGerl0t1TKDGJJgsTu57y?utm_source=generator&theme=0"
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Player - C-LoS"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
