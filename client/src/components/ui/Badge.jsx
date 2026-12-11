export default function Badge({ children, variant = "info", className = "" }) {

  const variants = {
    info: "rounded bg-[#023E8A] px-2.5 py-0.5 text-xs font-medium text-white",
    Low: "inline-flex items-center rounded bg-gray-600 px-2.5 py-1 text-xs font-medium text-white",
    Medium:
      "inline-flex items-center rounded bg-yellow-600 px-2.5 py-1 text-xs font-medium text-white",
    High: "inline-flex items-center rounded bg-red-600 px-2.5 py-1 text-xs font-medium text-white",
    Pending:
      "inline-flex items-center rounded bg-orange-600 px-2.5 py-1 text-xs font-medium text-white",
    "In Progress":
      "inline-flex items-center rounded bg-[#0077B6] px-2.5 py-1 text-xs font-medium text-white",
    Completed:
      "inline-flex items-center rounded bg-green-600 px-2.5 py-1 text-xs font-medium text-white",
    guideTag:
      "inline-flex items-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-[#0077B6]",
    guideLow:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-gray-600",
    guideMedium:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-yellow-600",
    guideHigh:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-red-600",
    guidePending:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-orange-600",
    guideInProgress:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-[#0077B6]",
    guideCompleted:
      "inline-flex shrink-0 items-center justify-center rounded border border-black bg-white px-2.5 py-1 text-xs font-bold text-green-600",
  };

  const badgeClass = `${variants[variant] || variants.info} ${className}`.trim();

  return <span className={badgeClass}>{children}</span>;
}
