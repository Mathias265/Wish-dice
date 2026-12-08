import { useRef } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { toPng } from "html-to-image";
import { NavLink } from "react-router";
import Dice from "@/components/Dice";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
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

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cardRef = useRef<HTMLElement>(null);

  if (!state?.answer) return <Navigate to="/" replace />;

  async function save() {
    const { error } = await supabase.rpc("save_wish", {
      p_device: getDeviceId(),
      p_wish: state.wish,
      p_category: state.category,
      p_face: state.face,
      p_answer: state.answer,
    });
    if (error) return void toast.error(error.message);
    navigate("/wishes");
  }

  return (
    <div className="flex min-h-screen flex-col bg-gold text-night">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-white font-bold text-xl">
          {" "}
          <NavLink to="/" end>
            Wish Dice{" "}
          </NavLink>
        </h1>
        <Link to="/" className="font-bold">
          New wish
        </Link>
      </header>
      <main
        ref={cardRef}
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-8 p-6 lg:flex-row lg:items-center lg:gap-16"
      >
        <div className="flex items-center gap-4 lg:flex-1 lg:flex-col lg:gap-6">
          <Dice
            face={state.face}
            className="size-20 rounded-[18px] p-3 lg:size-70 lg:rounded-[60px] lg:p-11 bg-night! [&>span]:bg-white!"
          />
          <p className="text-lg font-bold">You rolled {state.face}</p>
        </div>

        <div className="space-y-6 lg:flex-1">
          <h1 className="font-display text-5xl lg:text-7xl">
            {verdicts[state.face - 1]}.
          </h1>
          <p className="text-xl font-medium lg:text-3xl">{state.answer}</p>

          <div className="rounded-2xl bg-cream p-5">
            <p className="text-sm">Your wish</p>
            <p className="text-lg font-bold">{state.wish}</p>
          </div>

          <div data-no-share="true" className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={save}
              className="rounded-2xl bg-night px-10 py-4 font-bold text-white"
            >
              Save my wish
            </button>
            <ShareButton
              wish={state.wish}
              face={state.face}
              answer={state.answer}
              className="rounded-2xl border-2 border-night px-10 py-4 font-bold"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
