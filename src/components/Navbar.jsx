import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "experience", label: "Experience" },
    { id: "destinations", label: "Destinations" },
    { id: "about", label: "About" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <img
          src="//capp.nicepage.com/images/default-logo.png"
          alt="Logo"
          className="h-8"
        />

        {/* Desktop menu */}
        <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-800">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-[#c684a0] transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col items-center py-6 gap-6 text-sm font-semibold">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="hover:text-[#c684a0]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
