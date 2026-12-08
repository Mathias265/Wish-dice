// src/components/Dice.tsx
const pips: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

type Props = { face: number; className?: string };

export default function Dice({
  face,
  className = "size-48 p-8 rounded-[40px]",
}: Props) {
  return (
    <div
      className={`grid grid-cols-3 grid-rows-3 place-items-center bg-white ${className}`}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          className={
            pips[face].includes(i)
              ? "aspect-square w-3/5 rounded-full bg-night"
              : ""
          }
        />
      ))}
    </div>
  );
}
