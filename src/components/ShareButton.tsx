import { useRef } from "react";
import { toBlob } from "html-to-image";
import { toast } from "sonner";
import Dice from "@/components/Dice";

const verdicts = [
  "Not yet",
  "Slow road",
  "Maybe, if you move",
  "Looking good",
  "Strong yes",
  "It's yours",
];

type Props = { wish: string; face: number; answer: string; className?: string };

export default function ShareButton({ wish, face, answer, className }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<File | null>(null);

  async function share() {
    if (!fileRef.current) {
      const blob = await toBlob(cardRef.current!, { pixelRatio: 3 });
      if (!blob) return void toast.error("Couldn't create the image.");
      fileRef.current = new File([blob], "my-2027-wish.png", {
        type: "image/png",
      });
    }
    const file = fileRef.current;

    // open the share menu
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          text: `Roll your own wish: ${window.location.origin}`,
        });
      } catch (e) {
        if ((e as Error).name === "NotAllowedError")
          toast("Image ready. Tap Share again.");
      }
      return;
    }

    // fallback: download it
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <>
      <button onClick={share} className={className}>
        Share as image
      </button>

      {/* off-screen card that becomes the image */}
      <div aria-hidden="true" className="fixed top-0 -left-[9999px]">
        <div
          ref={cardRef}
          className="flex h-[450px] w-[360px] flex-col justify-between bg-gold p-7 text-night"
        >
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 64 64" className="size-10">
              <rect width="64" height="64" rx="16" fill="#14213D" />
              <g fill="#FFC43D">
                <circle cx="17" cy="17" r="5.5" />
                <circle cx="47" cy="17" r="5.5" />
                <circle cx="17" cy="47" r="5.5" />
                <circle cx="47" cy="47" r="5.5" />
                <path d="M32 19L35.5 28.5L45 32L35.5 35.5L32 45L28.5 35.5L19 32L28.5 28.5Z" />
              </g>
            </svg>
            <span className="font-display text-xl">Wish Dice</span>
          </div>

          <div className="flex items-center gap-4">
            <Dice
              face={face}
              className="size-20 shrink-0 rounded-[18px] p-3 bg-night! [&>span]:bg-white!"
            />
            <p className="font-display text-3xl leading-none">
              {verdicts[face - 1]}
            </p>
          </div>

          <p className="line-clamp-5 text-lg font-medium">{answer}</p>

          <div className="rounded-2xl bg-cream p-4">
            <p className="text-xs">My 2027 wish</p>
            <p className="font-bold break-words">{wish}</p>
          </div>

          <p className="text-center text-sm font-bold">
            Roll yours at {window.location.host}
          </p>
        </div>
      </div>
    </>
  );
}
