import React from "react";

function Pricing() {
  const plans = [
    {
      title: "Casual Gamer",
      price: "₹99",
      time: "/ hour",
      color: "pink",
      features: [
        "PS5 Access",
        "Free WiFi",
        "Standard Headset",
        "Cold Drink Included",
      ],
    },

    {
      title: "Pro Gamer",
      price: "₹299",
      time: "/ 4 hours",
      color: "cyan",
      popular: true,
      features: [
        "RTX Gaming PC",
        "240Hz Monitor",
        "Premium Headset",
        "Snack + Drink",
        "Tournament Access",
      ],
    },

    {
      title: "Night Pass",
      price: "₹799",
      time: "/ night",
      color: "purple",
      features: [
        "Unlimited Gaming",
        "Private Room",
        "2 Free Meals",
        "Streaming Setup",
        "VIP Lounge",
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0f] text-white py-24 px-6 md:px-12 relative overflow-hidden">

      {/* BG Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-pink-500 text-sm mb-4">
            Pricing Plans
          </p>

          <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight">
            Choose Your <br />
            <span className="text-cyan-400">Gaming Plan</span>
          </h1>

          <p className="text-white/50 mt-6 max-w-2xl mx-auto text-lg leading-8">
            Flexible pricing for casual players, hardcore gamers,
            and all-night grinding sessions.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (

            <div
              key={index}
              className={`relative backdrop-blur-xl border rounded-3xl p-8 transition duration-300 hover:-translate-y-3 overflow-hidden
              
              ${
                plan.color === "pink"
                  ? "border-pink-500/20 bg-pink-500/5 hover:border-pink-500/50"
                  : plan.color === "cyan"
                  ? "border-cyan-500/20 bg-cyan-500/5 hover:border-cyan-500/50"
                  : "border-purple-500/20 bg-purple-500/5 hover:border-purple-500/50"
              }`}

            >

              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-5 right-5 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-[2px]">
                  Most Popular
                </div>
              )}

              {/* Title */}
              <h2 className="text-3xl font-black mb-4">
                {plan.title}
              </h2>

              {/* Price */}
              <div className="flex items-end gap-2 mb-8">

                <span className="text-6xl font-black">
                  {plan.price}
                </span>

                <span className="text-white/50 mb-2">
                  {plan.time}
                </span>

              </div>

              {/* Features */}
              <div className="space-y-4 mb-10">

                {plan.features.map((feature, i) => (

                  <div
                    key={i}
                    className="flex items-center gap-3 text-white/70"
                  >
                    <span className="text-green-400">✔</span>
                    {feature}
                  </div>

                ))}

              </div>

             

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;