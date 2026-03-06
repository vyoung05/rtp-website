"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const socials = [
  {
    name: "YouTube (RTP Legacy)",
    url: "https://youtube.com/@c-los_rtplegacy?si=JDOw7FGiexfMrFPA",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "YouTube (Sports)",
    url: "https://youtube.com/@rtp_sportsnetwork",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitch",
    url: "https://www.twitch.tv/realtalkproductions",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
      </svg>
    ),
  },
  {
    name: "Spotify",
    url: "https://open.spotify.com/artist/3oGerl0t1TKDGJJgsTu57y?si=CiyWdMLtQS-9V_bePaR_LQ",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/us/artist/c-los/1855729289",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.042-1.8-.335-2.22-1.09-.466-.837-.2-1.98.582-2.54.37-.266.8-.416 1.245-.498.48-.09.964-.155 1.444-.24.213-.04.413-.108.548-.307.076-.117.112-.25.114-.39V9.752c0-.184-.04-.3-.207-.35-.2-.058-.404-.094-.608-.13l-3.647-.672c-.02-.004-.042-.003-.065-.003v7.734c.002.39-.05.773-.228 1.13-.293.593-.77.96-1.4 1.13-.358.097-.722.148-1.09.16-.96.028-1.79-.375-2.18-1.14-.43-.843-.13-1.965.644-2.505.36-.25.77-.39 1.2-.468.457-.082.917-.145 1.375-.228.247-.044.478-.126.627-.35.068-.103.104-.227.105-.35l.002-8.577c0-.288.076-.507.326-.67.135-.088.284-.14.44-.167l5.102-.932c.252-.046.504-.088.76-.1.28-.015.45.122.474.404.004.063.003.126.003.19v5.747z" />
      </svg>
    ),
  },
  {
    name: "Patreon",
    url: "https://www.patreon.com/RealTalkProductions",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.386.524c-4.764 0-8.64 3.876-8.64 8.64 0 4.75 3.876 8.613 8.64 8.613 4.75 0 8.614-3.864 8.614-8.613C24 4.4 20.136.524 15.386.524zM.003 23.537h4.22V.524H.003z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(196,30,58,0.06)_0%,transparent_60%)]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-display uppercase tracking-[0.3em] text-rtp-gold mb-3">
            Let&apos;s Work Together
          </p>
          <h2 className="section-title">
            Contact & <span className="text-gradient-red">Collaborations</span>
          </h2>
          <div className="divider mx-auto mb-6" />
          <p className="section-subtitle mx-auto">
            For business inquiries, collaborations, or partnerships — reach out and
            let&apos;s create something real.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card"
          >
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Send a Message
            </h3>
            <form
              action="https://formsubmit.co/realtalkproductions.inc@gmail.com"
              method="POST"
              className="space-y-5"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_subject"
                value="New message from RTP Website"
              />
              <input type="hidden" name="_template" value="table" />

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-rtp-dark border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-rtp-red/50 focus:ring-1 focus:ring-rtp-red/30 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-rtp-dark border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-rtp-red/50 focus:ring-1 focus:ring-rtp-red/30 transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  className="w-full px-4 py-3 bg-rtp-dark border border-white/10 rounded-lg text-white focus:outline-none focus:border-rtp-red/50 focus:ring-1 focus:ring-rtp-red/30 transition-all"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Music Collaboration">Music Collaboration</option>
                  <option value="Business Partnership">Business Partnership</option>
                  <option value="Sponsorship">Sponsorship</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-rtp-dark border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-rtp-red/50 focus:ring-1 focus:ring-rtp-red/30 transition-all resize-none"
                  placeholder="Tell us about your project or idea..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center text-base"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Socials + Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Quick connect */}
            <div className="card">
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                Connect With RTP
              </h3>
              <p className="text-gray-400 mb-6">
                Follow RealTalkProductions across all platforms and join the community.
              </p>

              <div className="space-y-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-rtp-red/10 hover:border-rtp-red/20 transition-all duration-300 group"
                  >
                    <span className="text-gray-400 group-hover:text-rtp-red transition-colors">
                      {social.icon}
                    </span>
                    <span className="text-gray-300 group-hover:text-white font-medium transition-colors">
                      {social.name}
                    </span>
                    <svg
                      className="w-4 h-4 ml-auto text-gray-600 group-hover:text-rtp-red transition-all group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Email direct */}
            <div className="card text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rtp-red/10 border border-rtp-red/20 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-rtp-red"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h4 className="font-display text-lg font-bold text-white mb-2">
                Email Us Directly
              </h4>
              <a
                href="mailto:realtalkproductions.inc@gmail.com"
                className="text-rtp-gold hover:text-rtp-gold-light transition-colors text-lg"
              >
                realtalkproductions.inc@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
