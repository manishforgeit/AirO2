import { Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/vision", label: "Vision" },
    { path: "/aircraft", label: "Aircraft Concept" },
    { path: "/technology", label: "Technology" },
    { path: "/sustainability", label: "Sustainability" },
    { path: "/research", label: "Research & Innovation" },
    { path: "/founder", label: "Founder Story" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                <span className="font-bold text-black text-lg">A</span>
              </div>
              <span className="text-xl font-light tracking-wider">
                AirO<span className="text-emerald-400">2</span> Aerospace
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-all duration-300 hover:text-emerald-400 ${
                  location.pathname === link.path ? "text-emerald-400" : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Button className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50 active:scale-95 text-black font-medium px-6 transition-all duration-300">
            Start a Project →
          </Button>
        </div>
      </div>
    </nav>
  );
}
