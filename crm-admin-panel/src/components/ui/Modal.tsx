// components/ui/Modal.tsx
"use client";
import Button from "@/components/ui/Button";
import { ReactNode, useEffect, useState } from "react";
import {
  X,
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
  Loader2,
} from "lucide-react";

type ModalType = "info" | "success" | "warning" | "error";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  type?: ModalType;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  showButtons?: boolean;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  isLoading?: boolean;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  type = "info",
  confirmText = "تایید",
  cancelText = "انصراف",
  onConfirm,
  onCancel,
  showButtons = true,
  size = "md",
  disabled = false,
  isLoading = false,
}: ModalProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setVisible(false);
      return;
    }
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (disabled || isLoading) return;
    setIsAnimating(true);
    setTimeout(() => {
      onClose();
      setIsAnimating(false);
    }, 200);
  };

  const handleConfirm = () => {
    if (disabled || isLoading) return;
    if (onConfirm) onConfirm();
    else handleClose();
  };

  const handleCancel = () => {
    if (disabled || isLoading) return;
    if (onCancel) onCancel();
    handleClose();
  };

  const getIcon = () => {
    if (isLoading) {
      return <Loader2 className="h-8 w-8 animate-spin text-blue-500" />;
    }
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-8 w-8 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-8 w-8 text-yellow-500" />;
      case "error":
        return <AlertCircle className="h-8 w-8 text-red-500" />;
      default:
        return <Info className="h-8 w-8 text-blue-500" />;
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case "sm":
        return "max-w-md";
      case "lg":
        return "max-w-2xl";
      default:
        return "max-w-lg";
    }
  };

  const hiddenState = isAnimating || !visible;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity duration-200 ease-out ${hiddenState ? "opacity-0" : "opacity-100"
        }`}
      onClick={handleClose}
    >
      <div
        className={`relative mx-3 flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden ${getSizeClass()} rounded-xl border border-gray-200 bg-white shadow-xl dark:border-[#1e1e1e]/50 dark:bg-[#161616] transition-[opacity,transform] duration-200 ease-out sm:mx-4 sm:max-h-[calc(100dvh-3rem)] ${hiddenState ? "scale-95 opacity-0" : "scale-100 opacity-100"
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex shrink-0 items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-[#1e1e1e]/50 sm:px-6"
          dir="rtl"
        >
          {!disabled && !isLoading && (
            <Button
              onClick={handleClose}
              variant="primary"
              size="icon"
              hideIcon
              className="p-1.5 dark:hover:bg-[#1e1e1e] dark:hover:text-gray-300"
            >
              <X size={20} />
            </Button>
          )}
          {getIcon()}
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </h2>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
          {children}
        </div>
        {showButtons && (
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-gray-200 px-4 py-3 dark:border-[#1e1e1e]/50 sm:px-6">
            <Button
              onClick={handleConfirm}
              disabled={disabled || isLoading}
              variant="primary"
              hideIcon
              className={`h-10 px-5 ${type === "warning"
                ? "!bg-amber-600 hover:!bg-amber-700"
                : type === "error"
                  ? "!bg-red-600 hover:!bg-red-700"
                  : ""
                } ${disabled || isLoading ? "cursor-not-allowed opacity-50" : ""
                }`}
            >
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              {confirmText}
            </Button>
            <Button
              onClick={handleCancel}
              disabled={disabled || isLoading}
              variant="secondary"
              hideIcon
              className={`h-10 px-5 ${disabled || isLoading ? "cursor-not-allowed opacity-50" : ""
                }`}
            >
              {cancelText}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;