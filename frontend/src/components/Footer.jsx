import React from "react";
import { FaInstagram, FaDiscord, FaYoutube, FaTwitch } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white border-t border-cyan-500/20 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-16">

        {/* Top */}
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12">

          {/* Logo */}
          <div>
            <h1 className="text-4xl font-black text-cyan-400">
              GameZone
            </h1>

            <p className="text-white/50 mt-4 leading-7">
              Premium gaming café experience with next-gen consoles,
              tournaments, and a gamer community.
            </p>
          </div>

          {/* Links */}
          <div>
            <h2 className="text-lg font-semibold mb-5 text-pink-500">
              Quick Links
            </h2>

            <ul className="space-y-3 text-white/60">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Home
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Pricing
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Tournaments
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Contact
              </li>
            </ul>
          </div>

          {/* Consoles */}
          <div>
            <h2 className="text-lg font-semibold mb-5 text-pink-500">
              Consoles
            </h2>

            <ul className="space-y-3 text-white/60">
              <li>PS5</li>
              <li>PS4</li>
              <li>Xbox Series X</li>
              <li>Gaming PCs</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-semibold mb-5 text-pink-500">
              Contact
            </h2>

            <p className="text-white/60 leading-7">
              Bhopal, Madhya Pradesh <br />
              support@gamezone.com <br />
              +91 98765 43210
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">

              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 transition cursor-pointer">
                <FaInstagram />
              </div>

              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:border-cyan-500 transition cursor-pointer">
                <FaDiscord />
              </div>

              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition cursor-pointer">
                <FaYoutube />
              </div>

              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition cursor-pointer">
                <FaTwitch />
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-white/40 text-sm">

          <p>
            © 2026 GameZone. All rights reserved.
          </p>

          <p className="mt-4 md:mt-0">
            Built for Gamers 🎮
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;