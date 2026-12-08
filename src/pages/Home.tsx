import { useState } from "react";
import Header from "@/components/Header";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Dice from "@/components/Dice";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
const categories = [
  "Career",
  "Money",
  "Love",
  "School",
  "Family",
  "Travel",
  "Other",
];

function Home() {
  const [wish, setWish] = useState("");
  const [category, setCategory] = useState("Career");
  const navigate = useNavigate();
  function handleRoll() {
    console.log("clicked", { wish, category });
    navigate("/roll", { state: { wish, category: category.toLowerCase() } });
  }

  return (
    <div className="min-h-screen w-full bg-night px-6 py-6 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Header />

        <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:items-center">
          <div className="flex-1">
            <h1 className="mb-8 max-w-xl font-display text-4xl lg:text-6xl">
              Roll your wish and let AI predict your 2027, just for fun.
            </h1>

            <Label htmlFor="wish" className="mb-2 text-muted-foreground">
              Your wish
            </Label>
            <Textarea
              id="wish"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              maxLength={120}
              placeholder="I wish to land a remote job"
              className="min-h-28 rounded-2xl border-2 text-black border-line bg-card p-4 text-lg"
            />
            <p>
              <p className="mt-2 text-sm text-[#B9C4DE]">
                Just for fun. Wishes are processed by AI and may be stored, so
                don't type private details.
              </p>
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {categories.map((name) => (
                <Button
                  key={name}
                  variant="outline"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`rounded-3xl border-2 px-6 py-5 ${
                    category === name
                      ? "border-gold bg-gold text-night hover:bg-gold hover:text-night"
                      : "border-line bg-transparent text-white hover:bg-card hover:text-black"
                  }`}
                >
                  {name}
                </Button>
              ))}
            </div>

            <Button
              onClick={handleRoll}
              disabled={!wish.trim()}
              className="mt-6 w-full rounded-2xl bg-gold px-12 py-7 text-lg font-bold text-night hover:bg-gold/90 lg:w-auto"
            >
              Roll for my wish
            </Button>
          </div>

          <div className="order-first flex justify-center lg:order-none lg:flex-1">
            <motion.div
              animate={{ y: [0, -55, 0] }}
              transition={{
                duration: 1, // Time in seconds for one full float cycle
                repeat: Infinity, // Loops the animation forever
                ease: "easeInOut", // Smooths the top and bottom turns
              }}
            >
              <Dice
                face={5}
                className="size-34 -rotate-10 rounded-[30px] p-5 lg:size-70 lg:rounded-[60px] lg:p-11"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
