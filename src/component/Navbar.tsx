import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return(
    <div className="p-6 md:px-16 md:py-10">
      <nav className="flex items-center justify-between md:border-b-2 border-[#000000] ">
{/* logo & title */}
        <div className="flex items-center mb-5 ">
            <img src="/logo.png" alt="logo" className="w-10 h-10" />
            <h1 className="text-xl md:text-2xl font-black uppercase ">Approx</h1>
        </div>
{/* desktop navlinks */}

        <ul className="uppercase font-semibold hidden md:flex gap-6 mb-5 ">
            <li>wallet</li>
            <li>partnership</li>
            <li>developers</li>
            <li>features</li>
        </ul>
        {/* cta button */}
        <button className="bg-[#1a4ef2] text-[#b2c7e5] mb-5  hidden md:flex font-semibold text-sm md:text-base rounded-sm py-4 px-4 md:px-6 uppercase ">
            get approx
        </button>

        {/* mobile navlinks */}
        <div className="md:hidden">
            <Menu size={28} onClick={toggleMenu} className="cursor-pointer" />
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={toggleMenu}
          />
          <aside className="relative ml-auto h-full w-[18rem] max-w-full bg-white p-6 shadow-2xl transition-transform duration-300 ease-out">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold uppercase">Menu</h2>
              <button onClick={toggleMenu} className="p-2 rounded-md hover:bg-gray-100">
                <X size={24} />
              </button>
            </div>
            <ul className="space-y-5 uppercase font-semibold text-lg">
              <li onClick={toggleMenu} className="cursor-pointer">wallet</li>
              <li onClick={toggleMenu} className="cursor-pointer">partnership</li>
              <li onClick={toggleMenu} className="cursor-pointer">developers</li>
              <li onClick={toggleMenu} className="cursor-pointer">features</li>
            </ul>
            <button
              onClick={toggleMenu}
              className="mt-8 w-full bg-[#1a4ef2] text-[#b2c7e5] font-semibold text-sm rounded-md py-3 uppercase"
            >
              get approx
            </button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Navbar;