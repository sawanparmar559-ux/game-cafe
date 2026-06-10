import React from "react";

const PricingCard = ({
  title,
  price,
  features,
  buttonText = "Book Now",
}) => {
  return (
    <div className="bg-zinc-900 border border-cyan-500/20 rounded-2xl p-6 shadow-lg hover:shadow-cyan-500/30 hover:-translate-y-2 transition-all duration-300">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-white mb-4">
        {title}
      </h2>

      {/* Price */}
      <h3 className="text-4xl font-extrabold text-cyan-400 mb-6">
        ₹{price}
        <span className="text-sm text-gray-400"> / hour</span>
      </h3>

      {/* Features */}
      <ul className="space-y-3 mb-6">
        {features.map((item, index) => (
          <li
            key={index}
            className="text-gray-300 flex items-center gap-2"
          >
            ✅ {item}
          </li>
        ))}
      </ul>

      {/* Button */}
      <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-xl transition duration-300">
        {buttonText}
      </button>
    </div>
  );
};

export default PricingCard;