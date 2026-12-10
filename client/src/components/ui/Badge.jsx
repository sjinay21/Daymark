export default function Badge({ children, variant = "info", className = "" }) {
  /*
  // OLD IMPLEMENTATION - Light tinted badge backgrounds
  const variants = {
    info: "rounded border border-[#90E0EF] bg-[#CAF0F8]/60 px-2 py-0.5 text-xs font-medium text-[#023E8A]",
    Low: "inline-flex items-center gap-1 rounded border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700",
    Medium:
      "inline-flex items-center gap-1 rounded border border-yellow-300 bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-800",
    High: "inline-flex items-center gap-1 rounded border border-red-300 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700",
    Pending:
      "inline-flex items-center rounded border border-orange-300 bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-orange-700",
    "In Progress":
      "inline-flex items-center rounded border border-[#90E0EF] bg-[#CAF0F8] px-2.5 py-0.5 text-xs font-medium text-[#023E8A]",
    Completed:
      "inline-flex items-center rounded border border-green-300 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700",
  };
  */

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
  };

  const badgeClass = `${variants[variant] || variants.info} ${className}`.trim();

  return <span className={badgeClass}>{children}</span>;
}
