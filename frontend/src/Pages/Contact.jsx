
const Contact = () => {
  return (
    <section className="min-h-screen bg-black text-white px-10 py-24">

      {/* Heading */}
      <div className="text-center mb-16">

        <p className="text-cyan-400 uppercase tracking-[5px]">
          Contact Us
        </p>

        <h1 className="text-5xl font-extrabold mt-4">
          Get In Touch
        </h1>

        <p className="text-gray-400 mt-4">
          Book your gaming session or contact us for tournaments.
        </p>

      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Left Side */}
        <div className="space-y-8">

          {/* Card */}
          <div className="bg-zinc-900 border border-cyan-500/20 p-6 rounded-2xl">

            <h2 className="text-2xl font-bold text-cyan-400 mb-2">
              Address
            </h2>

            <p className="text-gray-400">
              Tikrapara, Chhattisgarh
            </p>

          </div>

          {/* Card */}
          <div className="bg-zinc-900 border border-cyan-500/20 p-6 rounded-2xl">

            <h2 className="text-2xl font-bold text-cyan-400 mb-2">
              Phone
            </h2>

            <p className="text-gray-400">
              +91 9876543210
            </p>

          </div>

          {/* Card */}
          <div className="bg-zinc-900 border border-cyan-500/20 p-6 rounded-2xl">

            <h2 className="text-2xl font-bold text-cyan-400 mb-2">
              Email
            </h2>

            <p className="text-gray-400">
              gamezone@gmail.com
            </p>

          </div>

        </div>

        {/* Right Side Form */}
        <div className="bg-zinc-900 border border-cyan-500/20 rounded-2xl p-8">

          <form className="space-y-6">

            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />

            {/* Message */}
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            ></textarea>

            {/* Button */}
            <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition duration-300">

              Send Message

            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;

