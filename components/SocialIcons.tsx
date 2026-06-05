import { contato } from "@/data/contato";

type Variant = "footer" | "inline";

export default function SocialIcons({
  variant = "footer",
}: {
  variant?: Variant;
}) {
  const base =
    variant === "footer"
      ? "h-10 w-10 rounded-full border border-white/15 bg-white/5 text-white hover:bg-white hover:text-black"
      : "h-11 w-11 rounded-full bg-white/15 text-white hover:bg-white hover:text-brand-purple-800";

  return (
    <div className="flex items-center gap-3">
      <a
        href={contato.redes.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram da igreja"
        className={`grid place-items-center transition ${base}`}
      >
        <InstagramIcon />
      </a>
      <a
        href={contato.redes.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Canal da igreja no YouTube"
        className={`grid place-items-center transition ${base}`}
      >
        <YoutubeIcon />
      </a>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15.02V8.98L15.2 12 10 15.02Z" />
    </svg>
  );
}
