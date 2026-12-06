// Gabungkan class Tailwind, abaikan nilai kosong: cn("a", cond && "b")
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
