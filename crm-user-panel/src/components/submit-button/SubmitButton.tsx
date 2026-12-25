import type { ReactNode } from "react";

interface SubmitButtonProps {
  loading: boolean;
  children: ReactNode;
  icon?: string;
  iconPosition?: "start" | "end";
  className?: string;
}

// Primary form submit button; swaps its icon for a spinner and blocks re-submits while loading.
const SubmitButton = ({
  loading,
  children,
  icon,
  iconPosition = "end",
  className = "",
}: SubmitButtonProps) => {
  const iconElement = loading ? (
    <i className="icon-loader-circle animate-spin text-[13px]" />
  ) : icon ? (
    <i className={`${icon} text-[13px]`} />
  ) : null;

  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className={`btn btn-primary w-full justify-center !text-[13px] disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
    >
      {iconPosition === "start" && iconElement}
      {children}
      {iconPosition === "end" && iconElement}
    </button>
  );
};

export default SubmitButton;
