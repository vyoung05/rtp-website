"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-rtp-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/page2_img1_1000x1000.png"
              alt="RTP Logo"
              width={36}
              height={36}
              className="rounded-md"
            />
            <div>
              <span className="font-display text-lg font-bold">
                <span className="text-rtp-red">RealTalk</span>
                <span className="text-white">Productions</span>
                <span className="text-rtp-gold">_Inc</span>
              </span>
              <p className="text-gray-500 text-xs">
                Music · Sports · Gaming · Entertainment
              </p>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-gray-400 text-sm italic text-center">
            &ldquo;Where the conversation is always real.&rdquo;
          </p>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} RealTalkProductions_Inc. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
