import { useState, type InputHTMLAttributes } from "react";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  hasError?: boolean;
  showToggle?: boolean;
}

// Password field with lock icon and optional show/hide toggle, shared by the auth pages
// (login, register, reset-password, lock-screen).
const PasswordInput = ({
  id,
  className = "w-full ps-9 pe-9 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered",
  placeholder = "••••••••",
  hasError = false,
  showToggle = true,
  ...rest
}: PasswordInputProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative mt-1.5">
      <i className="icon-lock absolute top-1/2 -translate-y-1/2 left-3 text-[14px] text-tertiary" />
      <input
        id={id}
        type={visible ? "text" : "password"}
        className={hasError ? `${className} !border-danger-500` : className}
        placeholder={placeholder}
        aria-invalid={hasError || undefined}
        {...rest}
      />
      {showToggle && (
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="absolute top-1/2 -translate-y-1/2 right-3 left-auto text-tertiary"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {/* Masked → eye-off, revealed → eye */}
          <i className={`${visible ? "icon-eye" : "icon-eye-off"} text-[14px]`} />
        </button>
      )}
    </div>
  );
};

export default PasswordInput;
