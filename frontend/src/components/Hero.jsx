import { TrainFrontTunnel } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import BookingModel from "./BookingModel";

 export default function Hero() {

  const [BookingOpen, setBookingOpen] = useState(false);

  return (
<section className="min-h-screen bg-[#0a0a0f] text-white relative border-b border-white/10 overflow-hidden">
<BookingModel isOpen={BookingOpen} setIsOpen={setBookingOpen} />
  {/* Grid BG */}
  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,60,100,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,60,100,0.06)_1px,transparent_1px)] bg-[size:52px_52px]" />

  {/* Glow Effects */}
  <div className="absolute top-[-150px] left-[-100px] w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full" />
  <div className="absolute bottom-[-120px] right-[-80px] w-[400px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full" />

  <div className="relative z-10 grid lg:grid-cols-2 min-h-screen px-4 md:px-8 py-20 overflow-hidden">

    {/* Left */}
    <div className="flex flex-col justify-center">

      <p className="uppercase tracking-[4px] text-pink-500 text-xs mb-6">
        Est. 2019 · Level Up Your Downtime
      </p>

      <h1 className="text-[60px] md:text-[90px] lg:text-[110px] leading-[0.9] font-black uppercase">
        PLAY <br />
        <span className="text-pink-500">HARD.</span> <br />
        <span className="text-white/20">REST</span> NEVER
        <span className="text-pink-500">.</span>
      </h1>

      <p className="text-white/60 text-lg max-w-xl leading-8 mt-8">
        The ultimate game café experience — premium rigs, arcade
        classics, craft drinks, and a community built around the love
        of play.
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-6 mt-10">

        <button onClick={() => setBookingOpen(true)} className="px-6 py-3 bg-pink-500 hover:bg-pink-600 transition rounded-lg uppercase tracking-[2px] text-sm">
          Book Your Session
        </button>

        <button className="flex items-center gap-3 uppercase tracking-[2px] text-sm text-white/70 hover:text-white transition border-white-20">
          <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
            ▶
          </span>
          <Link to="/library" className="ml-3">
            View Games Library
          </Link>
        </button>


      </div>
    </div>

    {/* Right Floating Cards */}
    <div className="hidden lg:flex items-center justify-center relative z-10">

      <div className="space-y-6 relative">

        <div className="floating-card bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl w-[260px] hover:border-pink-500/40 transition">
          <h3 className="uppercase tracking-[2px] text-pink-500 text-xs">
            Console Zone
          </h3>

          <p className="text-white/60 mt-2">
            PS5 · Xbox Series X · Switch
          </p>
        </div>

        <div
          style={{ animationDelay: "1s" }}
          className="floating-card bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl w-[260px] ml-8 hover:border-cyan-500/40 transition"
        >
          <h3 className="uppercase tracking-[2px] text-cyan-400 text-xs">
            PC Arena
          </h3>

          <p className="text-white/60 mt-2">
            RTX 4080 · 240Hz Display
          </p>
        </div>

        <div
          style={{ animationDelay: "2s" }}
          className="floating-card bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl w-[260px] hover:border-pink-500/40 transition"
        >
          <h3 className="uppercase tracking-[2px] text-pink-500 text-xs">
            Tournaments
          </h3>

          <p className="text-white/60 mt-2">
            Weekly Events & Prizes
          </p>
        </div>

      </div>
    </div>
  </div>
</section>
 
  );
}