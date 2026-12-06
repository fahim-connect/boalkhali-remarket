import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Convert English numbers to Bengali numerals
export function toBengaliNumerals(n: number | string): string {
  if (n === undefined || n === null) return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return n.toString().replace(/[0-9]/g, (digit) => bengaliDigits[parseInt(digit, 10)]);
}

// Format currency in Bengali: ৳ ১,২০০
export function formatBengaliPrice(price: number): string {
  const formattedNumber = new Intl.NumberFormat("en-IN").format(price);
  return `৳ ${toBengaliNumerals(formattedNumber)}`;
}
