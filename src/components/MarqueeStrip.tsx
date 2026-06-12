const WORDS = ["Learn", "Study", "Success", "Discovery", "Creativity", "Strategy", "Beginning", "Work", "Science", "Growth", "Focus", "Victory"];

const Row = ({ variant, direction }: { variant: "white" | "orange"; direction: "left" | "right" }) => {
  const isOrange = variant === "orange";
  const items = [...WORDS, ...WORDS, ...WORDS];
  return (
    <div
      className={`flex overflow-hidden whitespace-nowrap py-4 ${
        isOrange ? "bg-primary text-primary-foreground" : "bg-white text-dark"
      } border-y border-black/10`}
    >
      <div
        className={`flex shrink-0 gap-12 px-6 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}
      >
        {items.map((w, i) => (
          <span key={i} className="font-display tracking-widest text-[28px] sm:text-[36px] flex items-center gap-12">
            {w}
            <span className={`inline-block w-2 h-2 rounded-full ${isOrange ? "bg-white" : "bg-primary"}`} />
          </span>
        ))}
      </div>
    </div>
  );
};

const MarqueeStrip = () => (
  <section className="relative bg-dark py-10 overflow-hidden">
    <div className="relative -rotate-[3deg] scale-110 space-y-3">
      <Row variant="white" direction="left" />
      <Row variant="orange" direction="right" />
    </div>
  </section>
);

export default MarqueeStrip;