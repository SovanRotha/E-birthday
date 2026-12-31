/** Whole-number ticks from zero to just above the highest value: at most four steps. */
export function countTicks(highest: number): number[] {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, highest / 4)));
  const step = [1, 2, 5, 10].map((factor) => factor * magnitude).find((size) => highest / size <= 4) ?? 1;
  const steps = Math.max(1, Math.ceil(highest / step));
  return Array.from({ length: steps + 1 }, (_, index) => index * step);
}
