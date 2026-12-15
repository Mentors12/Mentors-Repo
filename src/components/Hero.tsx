import { ArrowDown, ArrowUpRight, BookOpenCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import LeadForm from "@/components/LeadForm";

const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-dark px-5 pb-14 pt-32 text-primary-foreground sm:px-8 sm:pb-20 sm:pt-36">
    <div className="mx-auto grid max-w-[1140px] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
      <div className="animate-fade-up">
        <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
          ICSE Class 10 · 1-on-1 Online Tuition
        </div>
        <h1 className="max-w-[680px] font-display text-[clamp(46px,6.2vw,82px)] leading-[0.98]">
          CLASS 10 ICSE<br />
          <span className="text-primary">BOARD PREP</span><br />
          BUILT AROUND YOU.
        </h1>
        <p className="mt-6 max-w-[580px] text-[15px] leading-7 text-primary-foreground/70 sm:text-base">
          One-to-one subject support, familiar ICSE textbooks and focused practice for Maths, Physics, Chemistry and Biology.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="rounded-full px-6 font-semibold">
            <a href="#book-session">Choose a subject <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <a href="#result-preparation" className="inline-flex items-center gap-2 px-2 py-3 text-sm text-primary-foreground/70 transition-colors hover:text-primary">
            Watch result preparation <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/65">
          <span className="inline-flex items-center gap-2"><BookOpenCheck size={17} className="text-primary" /> ICSE-focused learning</span>
          <span className="inline-flex items-center gap-2"><BookOpenCheck size={17} className="text-primary" /> All PCMB subjects</span>
          <span className="inline-flex items-center gap-2"><BookOpenCheck size={17} className="text-primary" /> Personal mentor choice</span>
        </div>
      </div>
      <div id="book-session" className="scroll-mt-28">
        <LeadForm heading="Find your ICSE mentor" description="Choose a subject and teacher, then send your request directly to Vedant Mentors on WhatsApp." />
      </div>
    </div>
  </section>
);

export default Hero;
