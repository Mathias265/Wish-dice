import { Link } from "react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { getDeviceId } from "@/lib/device";
//mport { p } from "node_modules/cn/dist/compiler2";
import ShareButton from "@/components/ShareButton";
const verdicts = [
  "Not yet",
  "Slow road",
  "Maybe, if you move",
  "Looking good",
  "Strong yes",
  "It's yours",
];

type Wish = { wish: string; category: string; face: number; answer: string };

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .rpc("my_wishes", { p_device: getDeviceId() })
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        else setWishes(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-night text-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl">Wish Dice</span>
        <Link to="/" className="font-bold text-gold">
          Back
        </Link>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-4xl lg:text-6xl">My 2027 wishes</h1>
          <Link
            to="/"
            className="rounded-2xl bg-gold px-8 py-4 font-bold text-night"
          >
            Make another wish
          </Link>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : wishes.length === 0 ? (
          <p className="text-[#B9C4DE]">
            No wishes saved yet. Roll the die to add your first one.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {wishes.map((item, i) => (
              <div
                key={i}
                className="flex flex-col gap-4 rounded-3xl bg-[#1D2C50] p-7"
              >
                <span
                  className={`flex size-16 items-center justify-center rounded-2xl font-display text-3xl text-night ${
                    item.face >= 4 ? "bg-gold" : "bg-white"
                  }`}
                >
                  {item.face}
                </span>
                <p className="text-xl font-bold break-words">{item.wish}</p>
                <p className="text-[#B9C4DE]">{item.answer}</p>
                <p className="text-sm text-[#B9C4DE] capitalize">
                  {verdicts[item.face - 1]} · {item.category}
                </p>

                <ShareButton
                  wish={item.wish}
                  face={item.face}
                  answer={item.answer}
                  className="mt-auto rounded-xl border-2 border-gold py-3 font-bold text-gold"
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
