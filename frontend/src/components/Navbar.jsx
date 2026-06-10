 
import { Link } from "react-router-dom";

const Navbar = () => {

  const navLinks = [
    {
      name: "Home",
      path: "/",
    },

    {
      name: "Pricing",
      path: "/pricing",
    },

    {
      name: "PS2",
      dropdown: [
        "GTA San Andreas",
        "Tekken 5",
        "God of War",
      ],
    },

    {
      name: "PS4",
      dropdown: [
        "GTA IV",
        "WWE 2K17",
        "Call Of Duty",
      ],
    },

    {
      name: "PS5",
      dropdown: [
        "Spider-Man 2",
        "FC 26",
        "God Of War Ragnarok",
      ],
    },

    {
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    <nav className="bg-black text-white px-10 py-5 border-b border-cyan-500/20 sticky top-0 z-50 backdrop-blur-md">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-cyan-400">
          GameZone
        </h1>

        {/* Nav Items */}
        <ul className="flex gap-8 items-center text-lg">

          {navLinks.map((item, index) => (

            <div
              key={index}
              className="relative group"
            >

              {/* Normal Link */}
              {item.path && (
                <Link to={item.path}>
                  <li className="hover:text-cyan-400 cursor-pointer transition">
                    {item.name}
                  </li>
                </Link>
              )}

              {/* Dropdown */}
              {item.dropdown && (
                <>
                  <li className="hover:text-cyan-400 cursor-pointer list-none transition">
                    {item.name} ▾
                  </li>

                  <div className="absolute hidden group-hover:block top-10 left-0 bg-zinc-900 border border-cyan-500/20 rounded-xl overflow-hidden w-56 shadow-lg">

                    {item.dropdown.map((game, i) => (

                      <div
                        key={i}
                        className="px-5 py-3 hover:bg-cyan-500 hover:text-black cursor-pointer transition"
                      >
                        {game}
                      </div>

                    ))}

                  </div>
                </>
              )}

            </div>

          ))}

        </ul>

      </div>

    </nav>
  );
};

export default Navbar;
