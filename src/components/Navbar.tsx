import { useState } from "react";
import { Menu, X } from "lucide-react";

type NavbarProps = { onNavigate: (target: string) => void };

export function Navbar({ onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const links = [
    ["ABOUT", "about"], ["EVENTS", "events"], ["INNOVATION", "innovation"], ["CONTACT", "contact"],
  ];
  const navigate = (target: string) => {
    setOpen(false);
    onNavigate(target);
  };
  return (
    <nav className="navbar" aria-label="Main navigation">
      <button className="logo nav-action" onClick={() => navigate("home")} aria-label="Tech Fest home">TECH FEST</button>
      <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map(([label, target]) => <button className="nav-action" key={label} onClick={() => navigate(target)}>{label}</button>)}
      </div>
      <button className="menu-btn" onClick={() => navigate("events")}>EXPLORE</button>
    </nav>
  );
}
