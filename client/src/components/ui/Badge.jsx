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
  };

  const badgeClass = `${variants[variant] || variants.info} ${className}`.trim();

  return <span className={badgeClass}>{children}</span>;
}
