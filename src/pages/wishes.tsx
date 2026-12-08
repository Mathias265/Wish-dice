import { Link } from "react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { NavLink } from "react-router";
import { supabase } from "@/lib/supabase";
import Dice from "@/components/Dice";
import { getDeviceId } from "@/lib/device";
import ShareButton from "@/components/ShareButton";

const verdicts = [
  "Not yet",
  "Slow road",
  "Maybe, if you move",
  "Looking good",
  "Strong yes",
  "It's yours",
];

type Wish = {
  wish: string;
  category: string;
  face: number;
  answer: string;
};

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchWishes = async () => {
      try {
        const { data, error } = await supabase.rpc("my_wishes", {
          p_device: getDeviceId(),
        });

        if (error) throw error;

        if (isMounted) {
          setWishes(data ?? []);
        }
      } catch (error) {
        if (isMounted) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to load your wishes."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchWishes();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-night text-white mx-auto px-6 py-6 max-w-7xl">
      <header className="flex justify-between items-center py-2">
        <span className="text-white font-bold text-xl">
          {" "}
          <NavLink to="/" end>
            Wish Dice{" "}
          </NavLink>
        </span>

        <Link to="/" className="font-bold text-gold">
          Back
        </Link>
      </header>

      <main className="mx-auto w-full px-6 py-8">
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
          <div className="flex flex-col items-center justify-center gap-4 py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "linear",
              }}
            >
              <Dice face={5} />
            </motion.div>

            <p className="text-[#B9C4DE] mt-6">Loading your wishes...</p>
          </div>
        ) : wishes.length === 0 ? (
          <p className="text-[#B9C4DE]">
            No wishes saved yet. Roll the die to add your first one.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {wishes.map((item, i) => (
              <div
                key={`${item.wish}-${i}`}
                className="flex flex-col gap-4 rounded-3xl bg-[#1D2C50] p-7"
              >
                <span
                  className={`flex size-16 items-center justify-center rounded-2xl font-display text-3xl text-night ${
                    item.face >= 4 ? "bg-gold" : "bg-white"
                  }`}
                >
                  {item.face}
                </span>

                <p className="break-words text-xl font-bold">{item.wish}</p>

                <p className="text-[#B9C4DE]">{item.answer}</p>

                <p className="text-sm capitalize text-[#B9C4DE]">
                  {verdicts[item.face - 1] ?? "Unknown"} · {item.category}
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
