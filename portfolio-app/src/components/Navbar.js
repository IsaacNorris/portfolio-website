import { scrollToSection } from "../utils/scroll";

const navLinks = [
  // { href: '#', sectionId: null, label: 'Home' },
  { href: "#projects", sectionId: "projects", label: "Projects" },
  {
    href: "https://github.com/IsaacNorris",
    label: "GitHub",
    external: true,
  },
  { href: "#contact", sectionId: "contact", label: "Contact" },
];

function Navbar() {
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          onClick={(e) => handleNavClick(e, null)}
          className="text-lg font-semibold tracking-tight text-white transition-colors hover:text-indigo-400"
        >
          Isaac Norris
        </a>

        <ul className="flex items-center gap-1 sm:gap-2">
          {navLinks.map(({ href, sectionId, label, external }) => (
            <li key={label}>
              <a
                href={href}
                onClick={external ? undefined : (e) => handleNavClick(e, sectionId)}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white sm:px-4"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
