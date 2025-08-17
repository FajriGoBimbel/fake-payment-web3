import { Check } from "lucide-react";

export function StepDot({ active, done }: any) {
  return (
    <span
      className={
        "inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] " +
        (done
          ? " bg-green-600 text-white border-green-600"
          : active
          ? " bg-primary/10 border-primary/40"
          : " bg-muted border-border")
      }
      aria-hidden
    >
      {done ? <Check className="h-3 w-3" /> : ""}
    </span>
  );
}
