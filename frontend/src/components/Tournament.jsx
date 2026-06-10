
const Tournaments = () => {

  const tournaments = [
    {
      game: "BGMI Championship",
      prize: "₹10,000",
      entry: "₹199",
      date: "12 June 2026",
    },

    {
      game: "FC 26 Tournament",
      prize: "₹5,000",
      entry: "₹99",
      date: "18 June 2026",
    },

    {
      game: "Tekken Battle",
      prize: "₹7,000",
      entry: "₹149",
      date: "25 June 2026",
    },
  ];

  return (
    <section className="bg-black py-24 px-10">

      {/* Heading */}
      <div className="text-center mb-16">

        <p className="text-cyan-400 uppercase tracking-[5px]">
          Gaming Events
        </p>

        <h1 className="text-5xl font-extrabold text-white mt-4">
          Upcoming Tournaments
        </h1>

      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {tournaments.map((item, index) => (

          <div
            key={index}
            className="bg-zinc-900 border border-cyan-500/20 rounded-2xl p-8 hover:-translate-y-2 transition duration-300 hover:shadow-cyan-500/20 shadow-lg"
          >

            {/* Game */}
            <h2 className="text-3xl font-bold text-white">
              {item.game}
            </h2>

            {/* Prize */}
            <div className="mt-6">

              <p className="text-gray-400">
                Prize Pool
              </p>

              <h3 className="text-cyan-400 text-2xl font-bold">
                {item.prize}
              </h3>

            </div>

            {/* Entry */}
            <div className="mt-6">

              <p className="text-gray-400">
                Entry Fee
              </p>

              <h3 className="text-white text-xl font-semibold">
                {item.entry}
              </h3>

            </div>

            {/* Date */}
            <div className="mt-6">

              <p className="text-gray-400">
                Date
              </p>

              <h3 className="text-white text-xl font-semibold">
                {item.date}
              </h3>

            </div>

            {/* Button */}
            <button className="w-full mt-8 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition duration-300">

              Register Now

            </button>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Tournaments;
