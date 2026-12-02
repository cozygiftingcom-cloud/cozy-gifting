/** Top announcement bar. Messages must be factual (no invented offers or delivery promises). */
export function AnnouncementBar({ message }: { message: string }) {
  return (
    <div className="bg-navy text-white-cool px-4 py-2 text-center text-xs tracking-[0.15em] uppercase sm:text-sm">
      {message}
    </div>
  );
}
