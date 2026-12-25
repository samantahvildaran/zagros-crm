interface FormAlertProps {
  message?: string;
  variant?: "danger" | "success";
  className?: string;
}

const variants = {
  danger: { className: "badge-danger", icon: "icon-circle-alert" },
  success: { className: "badge-success", icon: "icon-circle-check" },
};

// Form-level message (e.g. Invalid credentials, password updated).
const FormAlert = ({ message, variant = "danger", className = "" }: FormAlertProps) => {
  if (!message) return null;
  const { className: variantClass, icon } = variants[variant];

  return (
    <div
      role={variant === "danger" ? "alert" : "status"}
      className={`flex items-start gap-2 p-3 rounded-lg text-[11.5px] font-medium ${variantClass} ${className}`}
    >
      <i className={`${icon} text-[13px] mt-px shrink-0`} />
      <p>{message}</p>
    </div>
  );
};

export default FormAlert;
