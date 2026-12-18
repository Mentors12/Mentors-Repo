const WORDS = ["Learn", "Study", "Success", "Discovery", "Creativity", "Strategy", "Beginning", "Work", "Science", "Growth", "Focus", "Victory"];

const Row = ({ variant, direction }: { variant: "white" | "orange"; direction: "left" | "right" }) => {
  const isOrange = variant === "orange";
  const items = [...WORDS, ...WORDS, ...WORDS];
  return (
    <div
      className={`flex overflow-hidden whitespace-nowrap py-1.5 ${
        isOrange ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"
      } border-y border-border`}
    >
      <div
        className={`flex shrink-0 gap-6 px-5 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-5 font-display text-[clamp(12px,1.1vw,16px)] tracking-widest">
            {w}
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${isOrange ? "bg-white" : "bg-primary"}`} />
          </span>
        ))}
      </div>
    </div>
  );
};

const MarqueeStrip = () => (
  <section className="relative bg-dark py-6 overflow-hidden">
    <div className="relative -ml-[60px] w-[calc(100%+120px)] -rotate-[1.5deg] space-y-1.5">
      <Row variant="white" direction="left" />
      <Row variant="orange" direction="right" />
    </div>
  </section>
);

export default MarqueeStrip;
