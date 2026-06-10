import { useState } from "react";
import { useContext } from "react";
import { BookingContext } from "../Context/BookingContext";
import toast from "react-hot-toast";
const BookingModel = ({ isOpen, setIsOpen }) => {
  const { bookings, setBookings } = useContext(BookingContext);

  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    setup: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData({
      ...bookingData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !bookingData.name ||
      !bookingData.email ||
      !bookingData.setup ||
      !bookingData.date ||
      !bookingData.time
    ) {
      toast.error("please fill all the fields");
      return;
    }

    localStorage.setItem("bookingData", JSON.stringify(bookingData));

    toast.success("Booking Confirmed!");

    setBookings((prev) => {
      const updatedBookings = [...prev, bookingData];

      console.log(updatedBookings);

      return updatedBookings;
    });
    setBookingData({
      name: "",
      email: "",
      setup: "",
      date: "",
      time: "",
    });

    setTimeout(() => {
      setIsOpen(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-5">
      {/* Modal Box */}
      <div className="bg-zinc-900 border border-cyan-500/20 rounded-3xl p-8 w-full max-w-xl relative shadow-2xl shadow-cyan-500/10">
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
        >
          ✕
        </button>

        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-cyan-400 uppercase tracking-[5px] text-sm">
            Reserve Your Setup
          </p>

          <h1 className="text-4xl font-extrabold text-white mt-3">
            Book Your Gaming Session
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <input
            type="text"
            name="name"
            value={bookingData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            value={bookingData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
          />

          {/* Setup */}
          <select
            name="setup"
            value={bookingData.setup}
            onChange={handleChange}
            className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
          >
            <option value="">Choose Setup</option>
            <option value="PS5">PS5</option>
            <option value="PS4">PS4</option>
            <option value="Gaming PC">Gaming PC</option>
            <option value="Racing Simulator">Racing Simulator</option>
          </select>

          {/* Date */}
          <input
            type="date"
            name="date"
            value={bookingData.date}
            onChange={handleChange}
            className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 [&::-webkit-calendar-picker-indicator]:invert"
          />

          {/* Time */}
          <input
            type="time"
            name="time"
            value={bookingData.time}
            onChange={handleChange}
            className="w-full bg-black border border-cyan-500/20 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400 [&::-webkit-calendar-picker-indicator]:invert"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition duration-300"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModel;
