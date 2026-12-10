export default function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  variant = "primary",
  className = "",
  disabled = false,
  ariaLabel,
}) {
  const variants = {
    primary:
      "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none",
    password:
      "w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-3.5 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none",
    search:
      "w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-8 text-sm text-gray-900 placeholder-gray-400 outline-none",
    date:
      "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none",
  };

  const inputClass = `${variants[variant] || variants.primary} ${className}`.trim();

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={inputClass}
    />
  );
}
