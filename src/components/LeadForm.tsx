import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const subjects = ["All PCMB", "Mathematics", "Physics", "Chemistry", "Biology", "English", "Computer Applications"];
const teacherOptions: Record<string, string[]> = {
  "All PCMB": ["Any available mentor", "Vishal Sir", "Prabhat Sir", "Riya Ma'am", "Fiza Ma'am", "Punit Sir", "Rachit Sir"],
  Mathematics: ["Any available mentor", "Punit Sir", "Rachit Sir"],
  Physics: ["Any available mentor", "Vishal Sir"],
  Chemistry: ["Any available mentor", "Prabhat Sir"],
  Biology: ["Any available mentor", "Riya Ma'am", "Fiza Ma'am"],
  English: ["Any available mentor"],
  "Computer Applications": ["Any available mentor"],
};

const bookingSchema = z.object({
  forWhom: z.enum(["Parent", "Student"]),
  subject: z.enum(subjects as [string, ...string[]]),
  teacher: z.string().trim().min(1),
  name: z.string().trim().min(2, "Enter your name.").max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
});

type LeadFormProps = { heading?: string; description?: string; defaultSubject?: string };

const fieldClass = "mt-2 h-11 w-full rounded-md border border-primary-foreground/15 bg-background/5 px-3 text-sm text-primary-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-primary";

const LeadForm = ({ heading = "Talk to our academic team", description = "Tell us what you need and continue in WhatsApp.", defaultSubject = "All PCMB" }: LeadFormProps) => {
  const [forWhom, setForWhom] = useState<"Parent" | "Student">("Parent");
  const [subject, setSubject] = useState(defaultSubject);
  const [teacher, setTeacher] = useState("Any available mentor");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = bookingSchema.safeParse({ forWhom, subject, teacher, name, phone });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check the form details.");
      return;
    }
    setError("");
    const message = [
      "Hello Vedant Mentors, I would like to enquire about ICSE Class 10 one-to-one tuition.",
      `Enquiry by: ${result.data.forWhom}`,
      `Name: ${result.data.name}`,
      `Mobile: ${result.data.phone}`,
      `Subject: ${result.data.subject}`,
      `Preferred teacher: ${result.data.teacher}`,
    ].join("\n");
    window.location.assign(`https://wa.me/919196014107?text=${encodeURIComponent(message)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="border border-primary/30 bg-dark2 p-5 shadow-lg sm:p-7" noValidate>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Mentor match</p>
      <h2 className="mt-2 font-display text-3xl text-primary-foreground">{heading}</h2>
      <p className="mt-2 text-sm leading-6 text-primary-foreground/60">{description}</p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-primary-foreground">Who is this enquiry for?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(["Parent", "Student"] as const).map((option) => (
            <Button
              key={option}
              type="button"
              variant={forWhom === option ? "default" : "outline"}
              aria-pressed={forWhom === option}
              onClick={() => setForWhom(option)}
              className="h-10 justify-start rounded-md"
            >
              {forWhom === option && <Check size={15} aria-hidden="true" />}{option}
            </Button>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-primary-foreground">
          Subject
          <select className={fieldClass} value={subject} onChange={(event) => { setSubject(event.target.value); setTeacher("Any available mentor"); }}>
            {subjects.map((option) => <option key={option} value={option} className="text-foreground">{option}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-primary-foreground">
          Preferred teacher
          <select className={fieldClass} value={teacher} onChange={(event) => setTeacher(event.target.value)}>
            {(teacherOptions[subject] ?? ["Any available mentor"]).map((option) => <option key={option} value={option} className="text-foreground">{option}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-primary-foreground">
          Your name
          <input className={fieldClass} autoComplete="name" maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" />
        </label>
        <label className="text-sm font-medium text-primary-foreground">
          Mobile number
          <input className={fieldClass} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit number" />
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      <Button type="submit" size="lg" className="mt-5 w-full rounded-full font-semibold">
        Continue to WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
      </Button>
      <p className="mt-3 text-center text-xs text-primary-foreground/45">Your message opens in WhatsApp addressed to +91 91960 14107.</p>
    </form>
  );
};

export default LeadForm;