export default function Button({
  children,
  variant = "solid",
  type = "button",
  onClick,
  disabled = false,
  className = "",
  ariaLabel,
}) {
  /*
  // OLD IMPLEMENTATION - Outlined edit/delete/cancel buttons
  const variants = {
    primary:
      "w-full bg-[#0077B6] hover:bg-[#023E8A] text-white py-2.5 px-4 rounded-lg text-center text-sm font-semibold cursor-pointer disabled:opacity-60",
    solid:
      "bg-[#0077B6] hover:bg-[#023E8A] text-white py-2 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
    outline:
      "bg-white hover:bg-[#CAF0F8] text-[#03045E] border border-gray-300 py-2 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-60",
    danger:
      "bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-60",
    tableEdit:
      "inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#03045E] hover:bg-[#CAF0F8] cursor-pointer",
    tableDelete:
      "inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer",
    sidebarActive:
      "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium bg-[#0077B6] text-white cursor-pointer",
    sidebarItem:
      "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#CAF0F8] hover:bg-[#023E8A] hover:text-white cursor-pointer",
    sidebarLogout:
      "flex w-full items-center justify-center gap-2 rounded-md border border-[#0096C7] bg-transparent px-3 py-2 text-sm font-medium text-[#CAF0F8] hover:bg-[#023E8A] hover:text-white cursor-pointer",
    navLogout:
      "inline-flex items-center justify-center gap-1.5 rounded-md bg-red-600 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-red-700 cursor-pointer",
    sidebarClose:
      "rounded-md p-1 text-[#90E0EF] hover:bg-[#023E8A] hover:text-white lg:hidden cursor-pointer",
    mobileMenu:
      "inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-[#03045E] hover:bg-[#CAF0F8] cursor-pointer",
    icon:
      "rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-[#03045E] cursor-pointer",
    passwordToggle:
      "absolute inset-y-0 right-2.5 flex items-center text-gray-500 hover:text-[#03045E] cursor-pointer",
    inputClear:
      "absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer",
  };
  */

  const variants = {
    primary:
      "w-full bg-[#0077B6] hover:bg-[#023E8A] text-white py-2.5 px-4 rounded-lg text-center text-sm font-semibold cursor-pointer disabled:opacity-60",
    solid:
      "bg-[#0077B6] hover:bg-[#023E8A] text-white py-2 px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
    add:
      "bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
    cancel:
      "bg-[#0077B6] hover:bg-[#023E8A] text-white py-2 px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center cursor-pointer disabled:opacity-60",
    outline:
      "bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-60",
    danger:
      "bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-60",
    tableEdit:
      "inline-flex items-center gap-1 rounded-md bg-[#0077B6] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#023E8A] cursor-pointer",
    tableDelete:
      "inline-flex items-center gap-1 rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 cursor-pointer",
    sidebarActive:
      "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium bg-[#0077B6] text-white cursor-pointer",
    sidebarItem:
      "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#CAF0F8] hover:bg-[#023E8A] hover:text-white cursor-pointer",
    sidebarLogout:
      "flex w-full items-center justify-center gap-2 rounded-md border border-[#0096C7] bg-transparent px-3 py-2 text-sm font-medium text-[#CAF0F8] hover:bg-[#023E8A] hover:text-white cursor-pointer",
    navLogout:
      "inline-flex items-center justify-center gap-1.5 rounded-md bg-red-600 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-red-700 cursor-pointer",
    sidebarClose:
      "rounded-md p-1 text-[#90E0EF] hover:bg-[#023E8A] hover:text-white lg:hidden cursor-pointer",
    mobileMenu:
      "inline-flex items-center justify-center rounded-md border border-gray-300 p-2 text-[#03045E] hover:bg-[#CAF0F8] cursor-pointer",
    icon:
      "rounded-md p-1 text-gray-500 hover:bg-gray-100 hover:text-[#03045E] cursor-pointer",
    passwordToggle:
      "absolute inset-y-0 right-2.5 flex items-center text-gray-500 hover:text-[#03045E] cursor-pointer",
    inputClear:
      "absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer",
  };

  const buttonClass = `${variants[variant] || variants.solid} ${className}`.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={buttonClass}
    >
      {children}
    </button>
  );
}
