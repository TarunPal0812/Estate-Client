import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ChevronDown ,X} from "lucide-react";
import toast from "react-hot-toast";

const NAV_ITEMS = [
  ["Header", "Home"],
  ["About", "About"],
  ["Projects", "Projects"],
  ["Testimonials", "Testimonials"],
];



const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userData, setuserData] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );
  const navigate = useNavigate();

  // Simulated login state
  let isLogin = false;
  userData ? isLogin = true : isLogin = false;
  // Simulated admin state
  const isAdmin = userData && userData.role === "admin";
  // const isLogin = false;
  // const isAdmin = false;

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    setuserData(null);
    setShowDropdown(false);
    navigate("/");
    toast.success("Logging out...");
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setShowMobileMenu(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-10 ${
        scrolled ? "bg-black/35 backdrop-blur-xl shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="logo" className="h-8" />

        {/* Desktop links */}
        <ul className="hidden md:flex gap-7 text-white">
          {NAV_ITEMS.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className="cursor-pointer hover:text-gray-600"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {!isLogin ? (
            <button
              onClick={() => navigate("/signup")}
              className="bg-white px-6 py-2 rounded-full text-sm md:px-8 md:py-2 cursor-pointer hover:scale-[1.02]"
            >
              Sign up
            </button>
          ) : (
            <div className="relative">
              <div
                className="flex items-center cursor-pointer"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <img
                  src={userData.avatar}
                  alt="avatar"
                  className="w-9 h-9 rounded-full object-cover border border-white"
                />
                <ChevronDown className="ml-1 text-white" />
              </div>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-md z-20 text-sm">
                  {isAdmin ? (
                    <button
                      onClick={() => navigate("/dashboard")}
                      className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                    >
                      Dashboard
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate("/wishlist")}
                      className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                    >
                      Wishlist
                    </button>
                  )}
                  <button
                    onClick={() => navigate("/profile")}
                    className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left hover:bg-gray-100 text-red-500"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hamburger Menu */}
          <img
            src={assets.menu_icon}
            onClick={() => setShowMobileMenu(true)}
            className="md:hidden  w-7 cursor-pointer"
            alt="menu"
          />
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-0 text-white transition-all duration-300 flex flex-col ${
          showMobileMenu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="  bg-black/50 backdrop-blur-2x h-full w-full relative">
          <button
            onClick={() => setShowMobileMenu(false)}
            className="absolute top-5 right-5 z-30 text-white"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          <ul className="flex flex-col items-center gap-4 mt-8 px-5 text-white text-lg h-screen font-medium">
            {NAV_ITEMS.map(([id, label]) => (
              <li key={id} className="w-full">
                <a
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  className="block w-full text-center px-4 py-4 rounded-full hover:bg-gray-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
