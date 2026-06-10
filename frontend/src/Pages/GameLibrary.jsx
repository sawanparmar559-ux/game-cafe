import React from "react";
import { useState } from "react";

export default function GameLibrary() {

  const [selectedPlatform, setSelectedPlatform] = useState("All");

  const games = [
    {
      title: "Spider-Man 2",
      platform: "PS5",
      genre: "Action",
      rating: "9.5",
      image: "https://images.unsplash.com/photo-1542751110-97427bbecf20",
    },

    {
      title: "God Of War",
      platform: "PS5",
      genre: "Adventure",
      rating: "9.8",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420",
    },

    {
      title: "GTA V",
      platform: "PC",
      genre: "Open World",
      rating: "9.7",
      image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8",
    },

    {
      title: "Call Of Duty",
      platform: "PS5",
      genre: "FPS",
      rating: "9.6",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
    },

    {
      title: "Tekken 5",
      platform: "PS2",
      genre: "Fighting",
      rating: "9.4",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f",
    },
  ];
  const filteredGames =
    selectedPlatform === "All"
      ? games
      : games.filter((game) => game.platform === selectedPlatform);

  return (
    <section className="min-h-screen bg-[#0a0a0f] text-white px-6 md:px-10 py-20">
      {/* Heading */}
      <select
        value={selectedPlatform}
        onChange={(e) => setSelectedPlatform(e.target.value)}
        className="bg-zinc-900 border border-cyan-500/20 px-5 py-3 rounded-xl mt-8"
      >
        <option value="All">All</option>
        <option value="PS5">PS5</option>
        <option value="PC">PC</option>
        <option value="PS2">PS2</option>
      </select>
      <div className="mb-16">
        <p className="uppercase tracking-[4px] text-pink-500 text-sm mb-4">
          Game Collection
        </p>

        <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight">
          Games <span className="text-cyan-400">Library</span>
        </h1>

        <p className="text-white/50 mt-5 max-w-2xl leading-8">
          Explore our premium collection of console and PC games.
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredGames.map((game, index) => (
          <div
            key={index}
            className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-3 transition duration-300 hover:border-cyan-500/40"
          >
            {/* Image */}
            <div className="overflow-hidden h-[260px]">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Top */}
              <div className="flex justify-between items-center mb-4">
                <span className="bg-pink-500/20 text-pink-400 px-4 py-1 rounded-full text-xs uppercase tracking-[2px]">
                  {game.platform}
                </span>

                <span className="text-yellow-400 font-bold">
                  ★ {game.rating}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-3xl font-black mb-3">{game.title}</h2>

              {/* Genre */}
              <p className="text-white/50 mb-6">{game.genre}</p>

              {/* Button */}
              <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl uppercase tracking-[2px] transition">
                Play Now
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <div className="relative overflow-hidden bg-zinc-900 border border-cyan-500/20 rounded-2xl px-8 py-5 shadow-lg shadow-cyan-500/10">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-cyan-500/5 blur-2xl"></div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <p className="text-cyan-400 uppercase tracking-[4px] text-sm font-semibold">
              Coming Soon
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">
              GTA VI
            </h2>

            <p className="text-gray-400 mt-3 text-lg">
              Available Soon For
              <span className="text-cyan-400 font-semibold"> PS5 </span>& PC
            </p>

            {/* Small Badge */}
            <div className="mt-5 inline-block bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full text-sm font-semibold">
              Open World • Ultra Graphics • 2026
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
