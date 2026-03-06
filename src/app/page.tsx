import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Legacy from "@/components/Legacy";
import Sports from "@/components/Sports";
import Gaming from "@/components/Gaming";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="h-px bg-gradient-to-r from-transparent via-rtp-red/20 to-transparent" />
        <Legacy />
        <div className="h-px bg-gradient-to-r from-transparent via-rtp-gold/20 to-transparent" />
        <Sports />
        <div className="h-px bg-gradient-to-r from-transparent via-rtp-red/20 to-transparent" />
        <Gaming />
        <div className="h-px bg-gradient-to-r from-transparent via-rtp-gold/20 to-transparent" />
        <About />
        <div className="h-px bg-gradient-to-r from-transparent via-rtp-red/20 to-transparent" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
