export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
}) {
  const base = "px-4 py-2 rounded-lg text-white";
  const styles = {
    primary: "bg-green-500 hover:bg-green-700",
    success: "bg-green-500 hover:bg-green-600",
    warning: "bg-yellow-400 hover:bg-yellow-500",
    danger: "bg-red-500 hover:bg-red-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${styles[variant]} w-full`}
    >
      {children}
    </button>
  );
}
