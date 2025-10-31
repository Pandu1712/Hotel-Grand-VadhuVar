import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import logo from "../assets/GV PNG Logo.png";

interface SubMenuItem {
  name: string;
  path: string;
}

interface NavItem {
  name: string;
  path: string;
  submenu?: SubMenuItem[];
}

const Navbar: React.FC = () => {
  const [activeDropdownDesktop, setActiveDropdownDesktop] = useState<number | null>(null);
  const [activeDropdownMobile, setActiveDropdownMobile] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const location = useLocation();
  const currentDate = new Date().toLocaleDateString();

  const navItems: NavItem[] = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    {
      name: "Accommodation",
      path: "/accommodation",
      submenu: [
        { name: "Premium Rooms", path: "/accommodation/premiumrooms" },
        { name: "Twin Share Rooms", path: "/accommodation/twinshareroom" },
        { name: "Standard Rooms", path: "/accommodation/standardroom" },
      ],
    },
    { name: "Contact", path: "/contact" },
  ];

  const toggleDropdownDesktop = (index: number) =>
    setActiveDropdownDesktop(activeDropdownDesktop === index ? null : index);

  const toggleDropdownMobile = (index: number) =>
    setActiveDropdownMobile(activeDropdownMobile === index ? null : index);

  return (
    <nav className="bg-[#143447] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer select-none">
          <img
            src={logo}
            alt="Hotel Logo"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#f8de71]"
          />
          <span className="text-xl md:text-2xl font-semibold tracking-wide">
            Hotel Grand VadhuVar
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, index) => (
            <div key={index} className="relative group">
              <a
                href={item.path}
                onClick={(e) => {
                  if (item.submenu) {
                    e.preventDefault();
                    toggleDropdownDesktop(index);
                  }
                }}
                className={`font-medium px-3 py-2 transition duration-300 rounded-md ${
                  location.pathname === item.path
                    ? "text-[#f8de71]"
                    : "hover:text-[#f8de71]"
                }`}
              >
                {item.name}
              </a>

              {activeDropdownDesktop === index && item.submenu && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 bg-white text-[#143447] rounded-xl shadow-lg border border-[#f8de71] w-48 overflow-hidden z-50">
                  {item.submenu.map((subItem, i) => (
                    <a
                      key={i}
                      href={subItem.path}
                      className={`block px-4 py-2 text-sm text-center font-medium transition-all duration-200 hover:bg-[#f8de71] hover:text-[#143447] ${
                        location.pathname === subItem.path
                          ? "bg-[#f8de71] text-[#143447]"
                          : ""
                      } ${
                        i < (item.submenu?.length ?? 0) - 1
                          ? "border-b border-gray-200"
                          : ""
                      }`}
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Date (Desktop only) */}
        <div className="hidden md:flex items-center">
          <span className="text-sm font-semibold bg-[#f8de71] text-[#143447] px-3 py-1 rounded-full shadow-sm">
            {currentDate}
          </span>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#143447] px-5 pb-4 space-y-2 border-t border-[#f8de71]/30">
          {navItems.map((item, index) => (
            <div key={index}>
              <a
                href={item.path}
                onClick={(e) => {
                  if (item.submenu) {
                    e.preventDefault();
                    toggleDropdownMobile(index);
                  } else {
                    setMenuOpen(false);
                  }
                }}
                className={`block w-full text-left font-medium py-2 px-3 rounded-md transition ${
                  location.pathname === item.path
                    ? "bg-[#f8de71] text-[#143447]"
                    : "text-white hover:bg-[#f8de71] hover:text-[#143447]"
                }`}
              >
                {item.name}
              </a>

              {activeDropdownMobile === index && item.submenu && (
                <div className="pl-4 mt-1 space-y-1 text-sm">
                  {item.submenu.map((subItem, i) => (
                    <a
                      key={i}
                      href={subItem.path}
                      className={`block py-1 px-2 rounded-md transition ${
                        location.pathname === subItem.path
                          ? "bg-[#f8de71] text-[#143447]"
                          : "text-white hover:bg-[#f8de71] hover:text-[#143447]"
                      }`}
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
