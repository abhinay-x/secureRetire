/* ──────────────────────────────────────────────────────────────
   lib/utils.ts – Shared utility functions
   ────────────────────────────────────────────────────────────── */

/**
 * Merge class names, filtering out falsy values.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format a number as Indian-style currency (₹).
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format a large number with abbreviations (K, L, Cr).
 */
export function formatCompact(value: number): string {
  if (value >= 1e7) return `₹${(value / 1e7).toFixed(1)}Cr`;
  if (value >= 1e5) return `₹${(value / 1e5).toFixed(1)}L`;
  if (value >= 1e3) return `₹${(value / 1e3).toFixed(1)}K`;
  return `₹${value}`;
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Get risk category color class.
 */
export function getRiskColor(category: string): string {
  switch (category.toLowerCase()) {
    case "low":
      return "text-green-400";
    case "medium":
      return "text-yellow-400";
    case "high":
      return "text-red-400";
    case "critical":
      return "text-red-500";
    default:
      return "text-gray-400";
  }
}

/**
 * Get risk category glow class.
 */
export function getRiskGlow(category: string): string {
  switch (category.toLowerCase()) {
    case "low":
      return "glow-teal";
    case "medium":
      return "glow-blue";
    case "high":
      return "glow-danger";
    case "critical":
      return "glow-danger";
    default:
      return "";
  }
}

/**
 * Get fraud level badge color.
 */
export function getFraudBadgeColor(level: string): string {
  switch (level) {
    case "low":
      return "bg-green-500/20 text-green-400 border-green-500/30";
    case "medium":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case "high":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
}

/**
 * Delay for async operations.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
