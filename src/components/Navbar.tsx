import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Comparison", href: "/#comparison" },
  { label: "Subjects", href: "/#subjects" },
  { label: "Mentors", href: "/#faculty" },
  { label: "Sampoorn 1-on-1", href: "/sampoorn-1on1" },
  { label: "Supreme 2.0", href: "/supreme-batch" },
  { label: "FAQs", href: "/#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed left-1/2 top-3 z-50 w-[calc(100%-24px)] max-w-[1140px] -translate-x-1/2 sm:top-4 sm:w-[calc(100%-40px)]">
      <div className="flex items-center justify-between border border-primary/25 bg-dark/95 px-4 py-2.5 shadow-lg backdrop-blur-xl sm:px-6">
        <a href="/#home" className="flex items-center no-underline">
          <img src="https://i.postimg.cc/2L3jmbh5/Vedant-Mentors-App0.png" alt="Vedant Mentors" className="h-9 w-auto" />
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="rounded-full px-3 py-2 text-xs font-medium text-primary-foreground/75 transition hover:bg-primary/15 hover:text-primary">{link.label}</a>)}
          <Button asChild size="sm" className="ml-2 rounded-full px-4">
            <a href="/#book-session">Free Trial</a>
          </Button>
        </div>
        <Button type="button" size="icon" variant="outline" className="lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {open && <div className="mt-2 grid gap-1 border border-primary/25 bg-dark p-3 shadow-lg lg:hidden">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-primary-foreground/80 hover:bg-primary/10">{link.label}</a>)}
        <a href="/#book-session" onClick={() => setOpen(false)} className="px-3 py-2 text-sm font-semibold text-primary">Choose a mentor</a>
      </div>}
    </nav>
  );
};

export default Navbar;
