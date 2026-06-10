import { BrowserRouter, Routes, Route } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
 
import Navbar from "./components/Navbar";

import Home from "./Pages/Home";
import Pricing from "./Pages/Pricing.jsx";
import Ps4 from "./Pages/ps4";
import Ps2 from "./Pages/ps2";
import Ps5 from "./Pages/ps5";
import Contact from "./Pages/Contact";
import GameLibrary from "./Pages/GameLibrary";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/pricing" element={<Pricing />} />

        <Route path="/ps2" element={<Ps2 />} />

        <Route path="/ps4" element={<Ps4 />} />

        <Route path="/ps5" element={<Ps5 />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/library" element={<GameLibrary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
