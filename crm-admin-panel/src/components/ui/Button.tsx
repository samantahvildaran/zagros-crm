"use client";
import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Loader2,
  Send,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Status / soft-tint variants (StatusButton API) */
export type StatusVariant =
  | "pending"
  | "progress"
  | "submitted"
  | "review"
  | "success"
  | "failed"
  | "expired";
/** Common action variants used across the CRM */
export type ActionVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost"
  | "submit"
  | "cancel";
export type ButtonVariant = StatusVariant | ActionVariant;
export type ButtonSize = "sm" | "md" | "lg" | "icon";

type VariantConfig = {
  button: string;
  defaultIcon?: LucideIcon;
  iconAnimation?: string;
};

const variantStyles: Record<ButtonVariant, VariantConfig> = {
  pending: {
    button:
      "!border-0 !bg-warn/10 !text-warn hover:!bg-warn/20 active:!bg-warn/25 focus-visible:ring-warn/30",
    defaultIcon: AlertTriangle,
  },
  progress: {
    button:
      "!border-0 !bg-info/10 !text-info hover:!bg-info/20 active:!bg-info/25 focus-visible:ring-info/30",
    defaultIcon: Loader2,
    iconAnimation: "animate-spin",
  },
  submitted: {
    button:
      "!border-0 !bg-violet-500/10 !text-violet-600 hover:!bg-violet-500/20 active:!bg-violet-500/25 focus-visible:ring-violet-500/30 dark:!bg-violet-400/10 dark:!text-violet-300 dark:hover:!bg-violet-400/20",
    defaultIcon: Send,
  },
  review: {
    button:
      "!border-0 !bg-bg-gold-soft !text-gold hover:!bg-gold/20 active:!bg-gold/25 focus-visible:ring-gold/30",
    defaultIcon: Search,
  },
  success: {
    button:
      "!border-0 !bg-success/10 !text-success hover:!bg-success/20 active:!bg-success/25 focus-visible:ring-success/30",
    defaultIcon: CheckCircle2,
  },
  failed: {
    button:
      "!border-0 !bg-danger/10 !text-danger hover:!bg-danger/20 active:!bg-danger/25 focus-visible:ring-danger/30",
    defaultIcon: XCircle,
  },
  expired: {
    button:
      "!border-0 !bg-text-muted/10 !text-text-muted hover:!bg-text-muted/20 active:!bg-text-muted/25 focus-visible:ring-text-muted/30",
    defaultIcon: Clock,
  },
  primary: {
    button:
      "!border-0 !bg-brand !text-text-inverse shadow-sm shadow-brand hover:!bg-brand-800 active:!bg-brand-900 focus-visible:ring-brand/40",
  },
  secondary: {
    button:
      "!border !border-border-base !bg-bg-panel-alt !text-text-secondary hover:!bg-bg-brand-soft hover:!text-brand active:!bg-brand/15 focus-visible:ring-brand/25 dark:!border-[#3a3a3a] dark:!bg-[#202020] dark:!text-gray-200 dark:hover:!bg-[#2b2b2b] dark:hover:!text-white dark:active:!bg-[#303030]",
  },
  danger: {
    button:
      "!border-0 !bg-danger/10 !text-danger hover:!bg-danger/20 active:!bg-danger/25 focus-visible:ring-danger/30",
  },
  ghost: {
    button:
      "!border-0 !bg-transparent !text-text-secondary hover:!bg-bg-brand-soft hover:!text-brand active:!bg-brand/15 focus-visible:ring-brand/25 shadow-none",
  },
  submit: {
    button:
      "!border-0 !bg-emerald-600 !text-white shadow-sm hover:!bg-emerald-700 active:!bg-emerald-800 focus-visible:ring-emerald-500/40",
  },
  cancel: {
    button:
      "!border-0 !bg-danger/10 !text-danger hover:!bg-danger/20 active:!bg-danger/25 focus-visible:ring-danger/30",
  },
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold",
  md: "gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold",
  lg: "gap-2.5 rounded-xl px-5 py-2.5 text-sm font-bold",
  icon: "h-9 w-9 shrink-0 items-center justify-center gap-0 rounded-xl !p-0 leading-none",
};

const baseClassName =
  "inline-flex items-center justify-center transition-[background-color,border-color,color,box-shadow,transform] duration-200 outline-none cursor-pointer [&_svg]:shrink-0 [&_svg]:stroke-[2.25] [&_svg]:text-current focus-visible:ring-2 focus-visible:ring-inset active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50";

/* ===== نگاشت خودکار رنگ دکمه‌های اقدام ===== */
const SUBMIT_LABEL_PATTERN = /^(ثبت|ذخیره|ارسال|تایید|اعمال|افزودن)/;
export function resolveActionVariant(
  variant: ButtonVariant,
  children: React.ReactNode,
): ButtonVariant {
  const label =
    typeof children === "string" || typeof children === "number"
      ? String(children).trim()
      : "";
  if (!label) return variant;
  if (label.startsWith("انصراف")) return "cancel";
  if (variant === "primary" && SUBMIT_LABEL_PATTERN.test(label))
    return "submit";
  return variant;
}

export function getButtonClassName({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  const current = variantStyles[variant] ?? variantStyles.primary;
  return cn(
    baseClassName,
    sizeStyles[size],
    current.button,
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "href"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  customIcon?: LucideIcon;
  iconPosition?: "start" | "end";
  hideIcon?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  /** Render as Next.js Link with the same button styles */
  href?: string;
  /* Passed to Next.js Link when `href` is set */
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon,
      customIcon,
      iconPosition = "start",
      hideIcon = false,
      loading = false,
      fullWidth = false,
      className,
      children,
      disabled,
      type = "button",
      href,
      target,
      rel,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant = resolveActionVariant(variant, children);
    const current = variantStyles[resolvedVariant] ?? variantStyles.primary;
    const IconComponent = loading
      ? Loader2
      : customIcon || icon || current.defaultIcon;
    const showIcon = Boolean(IconComponent) && (loading || !hideIcon);
    const usingDefaultAnimatedIcon =
      !loading && !customIcon && !icon && Boolean(current.iconAnimation);
    const iconClassName = cn(
      size === "sm" ? "h-3.5 w-3.5" : size === "icon" ? "h-5 w-5" : "h-4 w-4",
      (loading || usingDefaultAnimatedIcon) &&
      (current.iconAnimation || "animate-spin"),
    );
    const iconNode =
      showIcon && IconComponent ? (
        <IconComponent className={iconClassName} aria-hidden />
      ) : null;
    const classes = getButtonClassName({
      variant: resolvedVariant,
      size,
      fullWidth,
      className,
    });
    const content = (
      <>
        {iconNode && iconPosition === "start" ? iconNode : null}
        {size !== "icon" && children != null ? children : null}
        {size === "icon" && !iconNode ? children : null}
        {iconNode && iconPosition === "end" ? iconNode : null}
      </>
    );
    if (href && !disabled && !loading) {
      return (
        <Link href={href} className={classes} target={target} rel={rel}>
          {content}
        </Link>
      );
    }
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  },
);
Button.displayName = "Button";
/** Status-focused alias — same component, same soft-tint system */
export const StatusButton = Button;
export default Button;