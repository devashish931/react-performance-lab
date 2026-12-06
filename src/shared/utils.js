import { LABELS } from "./constants";

export const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

export function formatCommit(commit) {
  return commit ? commit.slice(0, 7) : "—";
}

export function formatLabel(key) {
  const parts = key.split(".");
  const last = parts.at(-1);

  if (LABELS[last]) return LABELS[last];

  return last.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}
