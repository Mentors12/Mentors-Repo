const Navbar = () => (
  <nav className="fixed top-[18px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-60px)] max-w-[1100px]">
    <div className="bg-dark/[0.92] backdrop-blur-xl rounded-[60px] px-7 py-3 flex items-center justify-between border border-primary/25 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <a href="#" className="font-display text-[22px] text-primary-foreground tracking-wide flex items-center gap-2 no-underline">
        VEDANT <span className="text-primary">Mentors</span>
      </a>
      <ul className="hidden md:flex gap-1 items-center list-none">
        {[
          { label: "Home", href: "#" },
          { label: "Paid Courses", href: "#paid-courses" },
          { label: "Free Resources", href: "#free-courses" },
          { label: "YouTube", href: "#youtube" },
          { label: "Connect", href: "#social" },
        ].map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-white/75 no-underline text-[13px] font-medium px-4 py-[7px] rounded-[30px] transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
            >
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="bg-accent text-accent-foreground no-underline text-[13px] font-semibold px-5 py-2 rounded-[30px] transition-all duration-200 hover:bg-accent-dark"
          >
            Contact
          </a>
        </li>
      </ul>
    </div>
  </nav>
);

export default Navbar;
