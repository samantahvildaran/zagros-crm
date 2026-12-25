interface FieldErrorProps {
  id: string;
  message?: string;
  className?: string;
}

// Inline validation message under an input. Link it with aria-describedby={id}.
const FieldError = ({ id, message, className = "" }: FieldErrorProps) => {
  if (!message) return null;

  return (
    <p id={id} className={`flex items-center gap-1.5 text-[11.5px] mt-1.5 text-danger-600 ${className}`}>
      <i className="icon-circle-alert text-[12px] shrink-0" />
      {message}
    </p>
  );
};

export default FieldError;
