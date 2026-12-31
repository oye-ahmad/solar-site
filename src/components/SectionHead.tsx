import { Reveal } from "./Reveal";
import { WordsReveal } from "./Motion";

export function SectionHead({ title, body, align = "left" }: { title: string; body?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="font-display t-1 font-bold text-balance text-fg"><WordsReveal text={title} /></h2>
      {body && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-lg text-muted ${align === "center" ? "mx-auto" : ""} measure`}>{body}</p>
        </Reveal>
      )}
    </div>
  );
}
