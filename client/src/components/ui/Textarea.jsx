export default function Textarea({
  value,
  onChange,
  placeholder = "",
  rows = 3,
  variant = "primary",
  className = "",
  disabled = false,
  ariaLabel,
}) {
  const variants = {
    primary:
      "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none",
  };

  const textareaClass = `${variants[variant] || variants.primary} ${className}`.trim();

  return (
    <textarea
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      aria-label={ariaLabel}
      className={textareaClass}
    />
  );
}
