import { cn } from "@/lib/utils/cn";

/**
 * Decorative CSS gift box for the hero. A stand-in until the interactive 3D scene (Phase 5).
 * Pure CSS, no images; floating motion is switched off for reduced-motion users.
 */
export function GiftBoxArt({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative aspect-square w-full max-w-md", className)}>
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgb(36_107_206/0.45),transparent_65%)] blur-2xl" />
      <div className="border-gold/30 absolute inset-[18%] rounded-full border" />
      <div className="border-white-cool/10 absolute inset-[6%] rounded-full border" />
      <div className="cg-float absolute inset-x-[24%] top-[30%] bottom-[18%]">
        {/* lid */}
        <div className="absolute inset-x-[-6%] top-0 h-[22%] rounded-md bg-[linear-gradient(135deg,#2a4f8f,#1b3566)] shadow-lg">
          <div className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-[linear-gradient(90deg,#a9864b,#e8cf9c,#a9864b)]" />
        </div>
        {/* bow */}
        <div className="absolute top-[-16%] left-1/2 flex -translate-x-1/2 gap-1">
          <span className="border-gold block h-10 w-14 -rotate-12 rounded-[60%_40%_50%_50%] border-[6px] sm:h-14 sm:w-20" />
          <span className="border-gold block h-10 w-14 rotate-12 rounded-[40%_60%_50%_50%] border-[6px] sm:h-14 sm:w-20" />
        </div>
        {/* body */}
        <div className="absolute inset-x-0 top-[20%] bottom-0 rounded-b-lg bg-[linear-gradient(160deg,#246bce,#14305e_70%)] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
          <div className="absolute inset-y-0 left-1/2 w-[12%] -translate-x-1/2 bg-[linear-gradient(90deg,#a9864b,#e8cf9c,#a9864b)]" />
          <div className="absolute inset-0 rounded-b-lg bg-[linear-gradient(90deg,transparent_55%,rgb(0_0_0/0.25))]" />
        </div>
      </div>
      {/* sparkles: the groovy 15% */}
      <span className="cg-twinkle bg-gold absolute top-[14%] right-[20%] size-3 rotate-45" />
      <span className="cg-twinkle bg-white-cool absolute bottom-[26%] left-[12%] size-2 rotate-45 [animation-delay:1.2s]" />
      <span className="cg-twinkle bg-gold absolute top-[38%] left-[16%] size-1.5 rotate-45 [animation-delay:0.6s]" />
    </div>
  );
}
