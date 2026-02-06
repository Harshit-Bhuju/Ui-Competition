import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Flower } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/insights", label: "Insights" },
    { href: "/studio", label: "Studio" },
    { href: "/quests", label: "Quests" },
    { href: "/therapy", label: "Therapy" },
  ];

  return (
    <>
      <nav className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] md:w-auto z-50">
        <div className="glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 md:gap-6 lg:gap-12 shadow-sm/5 hover:shadow-lg transition-all duration-300">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary/10 p-1.5 rounded-full group-hover:rotate-180 transition-transform duration-700">
              <Flower className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              MindBloom
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  location.pathname === link.href
                    ? "text-gray-900 bg-white shadow-sm"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                }`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 -mr-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-24 z-40 bg-white rounded-3xl shadow-2xl p-6 md:hidden border border-gray-100 origin-top">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`p-4 rounded-xl text-lg font-medium flex justify-between items-center ${
                    location.pathname === link.href
                      ? "bg-primary/5 text-primary"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}>
                  {link.label}
                  {location.pathname === link.href && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
