import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import useLogout from "../hooks/useLogout";
import { FaUserCircle } from "react-icons/fa"; // Import profile icon
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuToggleRef = useRef(null);
  const { auth } = useAuth();
  const logout = useLogout();
  const navigate = useNavigate();

  useEffect(() => {
    gsap.from("nav", { opacity: 0, duration: 1, ease: "power2.out" });
  }, []);

  const toggleMenu = () => {
    const menu = menuRef.current;
    const isHidden = menu.classList.contains("hidden");

    if (isHidden) {
      gsap.fromTo(
        menu,
        { height: 0 },
        { height: "100vh", duration: 0.5, ease: "power2.out" }
      );
    } else {
      gsap.fromTo(
        menu,
        { height: "100vh" },
        {
          height: 0,
          duration: 0.5,
          ease: "power2.in",
          onComplete: () => menu.classList.add("hidden"),
        }
      );
    }

    menu.classList.toggle("hidden", !isHidden);
    setIsMenuOpen(!isHidden);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !menuToggleRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
        menuRef.current.classList.add("hidden");
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const menu = menuRef.current;
      if (window.innerWidth >= 768) {
        menu.classList.remove("hidden");
        setIsMenuOpen(false);
      } else if (!isMenuOpen) {
        menu.classList.add("hidden");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  // const handleLogout = async () => {
  //   await logout();
  //   navigate("/login");
  // };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[10000] bg-black1 py-6 px-4 md:px-12 flex justify-between items-center shadow-lg">
      <a href="/">
        <img
          className="w-auto h-12 pl-5 scale-[1.6]"
          src={logo}
          alt="Uranium Tracker"
        />
      </a>

      <button
        id="menu-toggle"
        ref={menuToggleRef}
        className="md:hidden text-white text-2xl"
        onClick={toggleMenu}
      >
        <i className={isMenuOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
      </button>

      <div
        id="menu"
        ref={menuRef}
        className="hidden md:flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-7 absolute md:relative top-full left-0 right-0 bg-black1 md:bg-transparent pb-4 md:pb-0 shadow-md md:shadow-none w-full md:w-auto"
      >
        <ul className="lato text-white tracking-wide capitalize text-[16.2px] pl-10 md:pl-0 mb-4 md:mb-0 font-light flex flex-col md:flex-row gap-y-2 md:gap-y-0 md:gap-x-5 w-full md:w-auto">
          <NavLink
            to="/"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Home
          </NavLink>
          <NavLink
            to="/news"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            News
          </NavLink>
          {/* Add other NavLinks here */}
          <NavLink
            to="/investments"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Uranium Investments
          </NavLink>

          <NavLink
            to="/forum"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Forum
          </NavLink>
          <NavLink
            to="/videos"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Videos
          </NavLink>
          <NavLink
            to="/data"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Data
          </NavLink>
          <NavLink
            to="/calendar"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Calendar
          </NavLink>
          <NavLink
            to="/essentials"
            className="hover:text-lime2 transition-all duration-300 block py-2 px-4 md:p-0"
          >
            Uranium 101
          </NavLink>
        </ul>

        {auth?.user ? (
          <div className="flex items-center gap-x-4">
            {/* <button
              onClick={handleLogout}
              className="bg-lime1 text-[15px] text-black font-semibold px-3 py-1 hover:bg-lime2 hover:text-black transition-all duration-300 lato"
            >
              Logout
            </button> */}
            <NavLink
              to="/profile"
              className="text-white text-2xl hover:text-lime2 transition-all duration-300"
            >
              <FaUserCircle />
            </NavLink>
          </div>
        ) : (
          <div className="flex items-center gap-x-1">
            <NavLink
              to="/login"
              className="bg-lime1 text-[15px] text-black font-semibold px-3 py-1 hover:bg-lime2 hover:text-black transition-all duration-300 lato"
            >
              Log in
            </NavLink>
            {/* <NavLink
              to="/signup"
              className="bg-lime1 text-[15px] text-black font-semibold px-3 py-1 hover:bg-lime2 hover:text-black transition-all duration-300 lato"
            >
              Sign Up
            </NavLink> */}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
