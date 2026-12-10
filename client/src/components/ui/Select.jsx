export default function Select({
  value,
  onChange,
  children,
  variant = "primary",
  className = "",
  disabled = false,
  ariaLabel,
}) {
  const variants = {
    primary:
      "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none",
    filter:
      "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none",
  };

  const selectClass = `${variants[variant] || variants.primary} ${className}`.trim();

  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={selectClass}
    >
      {children}
    </select>
  );
}
