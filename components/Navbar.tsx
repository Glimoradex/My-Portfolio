import React, { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { ViewName } from "../types";

interface NavbarProps {
  currentView: ViewName;
  onNavigate: (view: ViewName) => void;
  transparentBg?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  transparentBg,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    // Initialize theme based on localStorage or system preference
    const savedTheme = localStorage.getItem("theme");
    if (
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const handleNav = (view: ViewName) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems: { id: ViewName; label: string }[] = [
    { id: "sobre", label: "Sobre Mim" },
    { id: "fotografia", label: "Fotografias" },
    { id: "videos", label: "Vídeos" },
    { id: "ilustracao", label: "Ilustrações" },
    { id: "design", label: "Designs" },
    { id: "contact", label: "Contato" },
  ];

  const getNavBackground = () => {
    if (transparentBg) return "bg-brutal-homeBg dark:bg-brutal-homeBg";
    return "bg-brutal-bg";
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-200 ${getNavBackground()} ${isScrolled ? "border-b-[3px] border-brutal-fg shadow-brutal" : "border-b-[3px] border-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex flex-col cursor-pointer group"
          onClick={() => handleNav("home")}
        >
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight uppercase border-[3px] rounded-2xl border-transparent group-hover:border-brutal-fg group-hover:bg-brutal-lime group-hover:text-brutal-fg px-3 py-1 transition-all duration-150">
            NICK SOUZA
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden min-[900px]:flex items-center gap-2 lg:gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`
                                text-xs lg:text-sm tracking-wide font-bold uppercase px-3 py-2 lg:px-4 lg:py-2 border-[2px] lg:border-[3px] rounded-full transition-all duration-200
                                ${
                                  currentView === item.id ||
                                  (item.id === "fotografia" &&
                                    currentView.startsWith("foto_"))
                                    ? "bg-brutal-fg text-white border-brutal-fg shadow-brutal translate-x-[-2px] translate-y-[-2px]"
                                    : "bg-white/50 dark:bg-brutal-black/50 text-brutal-fg border-brutal-fg shadow-[2px_2px_0px_var(--brutal-shadow)] hover:border-brutal-fg hover:shadow-brutal hover:bg-white dark:hover:bg-brutal-white dark:hover:text-brutal-black hover:translate-x-[-2px] hover:translate-y-[-2px]"
                                }
                            `}
            >
              {item.label}
            </button>
          ))}

          {/* Theme Toggle Button Desktop */}
          <button
            onClick={toggleTheme}
            className="p-2 border-[2px] lg:border-[3px] border-brutal-fg bg-white/50 dark:bg-brutal-black/50 shadow-[2px_2px_0px_var(--brutal-shadow)] rounded-full hover:shadow-brutal hover:bg-white dark:hover:bg-brutal-white dark:hover:text-brutal-black hover:translate-x-[-2px] hover:translate-y-[-2px] text-brutal-fg transition-all duration-200 ml-0 lg:ml-2"
            title="Alternar Modo Noturno"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Toggle & Theme */}
        <div className="min-[900px]:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-brutal-fg border-[3px] rounded-xl border-brutal-fg bg-brutal-bg shadow-brutal active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6" />
            ) : (
              <Moon className="w-6 h-6" />
            )}
          </button>
          <button
            className="text-brutal-fg border-[3px] rounded-xl border-brutal-fg p-1 shadow-brutal active:shadow-none active:translate-x-[2px] active:translate-y-[2px] bg-brutal-bg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`min-[900px]:hidden absolute top-full left-0 w-full ${getNavBackground()} border-b-[3px] border-brutal-fg flex flex-col p-6 gap-4 shadow-brutal-lg`}
        >
          <button
            onClick={() => handleNav("home")}
            className="text-left font-bold uppercase tracking-wide py-3 border-b-2 border-brutal-fg/20 text-brutal-fg w-full"
          >
            Home
          </button>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`
                                text-left font-bold uppercase tracking-wide py-3 border-b-2 border-brutal-fg/20
                                ${currentView === item.id || (item.id === "fotografia" && currentView.startsWith("foto_")) ? "text-brutal-magenta" : "text-brutal-fg"}
                            `}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
