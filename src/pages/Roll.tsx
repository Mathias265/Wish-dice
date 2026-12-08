import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { toast } from "sonner";
import Dice from "@/components/Dice";
import { supabase } from "@/lib/supabase";

export default function Roll() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState<{ face: number; answer: string } | null>(
    null
  );
  const [seconds, setSeconds] = useState(3);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!result) return;

    if (seconds === 0) {
      navigate("/result", { state: { ...state, ...result } });
      return;
    }

    toast.loading(`Redirecting you to the answer page in ${seconds}...`, {
      id: "redirect",
    });
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [result, seconds, state, navigate]);

  // close the toast when leaving this page
  useEffect(
    () => () => {
      toast.dismiss("redirect");
    },
    []
  );

  if (!state) return <Navigate to="/" replace />;

  async function stop() {
    setLoading(true);
    const face = Math.floor(Math.random() * 6) + 1;

    const ai = await supabase.functions.invoke("bright-function", {
      body: { wish: state.wish, category: state.category, face },
    });
    let answer: string | undefined = ai.data?.answer;

    // backup: your stored sentences
    if (!answer) {
      const { data } = await supabase.rpc("get_answer", {
        p_face: face,
        p_category: state.category,
      });
      answer = data;
    }

    if (!answer) {
      setLoading(false);
      toast.error("No answer found. Try again.");
      return;
    }
    setResult({ face, answer });
  }

  return (
    <div className="bg-night p-6 lg:px-8 min-h-screen">
      <div className="flex min-h-screen flex-col items-center justify-center gap-10  text-center text-white">
        <p>"{state.wish}"</p>
        <motion.div
          key={result ? "stopped" : "rolling"}
          animate={{ rotate: result ? 0 : 360 }}
          transition={
            result
              ? undefined
              : { repeat: Infinity, duration: 0.6, ease: "linear" }
          }
        >
          <Dice face={result?.face ?? 5} />
        </motion.div>
        <button
          onClick={stop}
          disabled={loading}
          className="rounded-2xl bg-gold px-12 py-4 font-bold text-night disabled:opacity-50  hover:cursor-pointer"
        >
          Stop the dice
        </button>
      </div>
    </div>
  );
}
