"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search, type LucideIcon } from "lucide-react";

export interface DropdownOption {
  value: string;
  label: string;
  icon?: LucideIcon;
}

interface CustomDropdownProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
  searchable?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  disabled?: boolean;
}

type MenuPosition = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: "top" | "bottom";
};

const VIEWPORT_GAP = 12;
const MENU_GAP = 8;
const DEFAULT_MENU_HEIGHT = 300;
const MIN_MENU_HEIGHT = 160;

export default function CustomDropdown({
  label,
  placeholder = "انتخاب کنید",
  options,
  value,
  onChange,
  required = false,
  className = "",
  searchable = true,
  searchValue = "",
  onSearchChange,
  disabled = false,
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchValue);
  const [mounted, setMounted] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  const normalizedSearch = localSearch.trim().toLocaleLowerCase("fa-IR");

  const filteredOptions =
    searchable && normalizedSearch
      ? options.filter((option) =>
          option.label.toLocaleLowerCase("fa-IR").includes(normalizedSearch),
        )
      : options;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLocalSearch(searchValue);
  }, [searchValue]);

  const updateMenuPosition = () => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    const spaceBelow = viewportHeight - rect.bottom - VIEWPORT_GAP - MENU_GAP;
    const spaceAbove = rect.top - VIEWPORT_GAP - MENU_GAP;

    const openUpward = spaceBelow < MIN_MENU_HEIGHT && spaceAbove > spaceBelow;

    const availableHeight = Math.max(
      MIN_MENU_HEIGHT,
      Math.min(DEFAULT_MENU_HEIGHT, openUpward ? spaceAbove : spaceBelow),
    );

    const width = Math.min(
      Math.max(rect.width, 220),
      viewportWidth - VIEWPORT_GAP * 2,
    );

    const left = Math.min(
      Math.max(VIEWPORT_GAP, rect.left),
      viewportWidth - width - VIEWPORT_GAP,
    );

    setMenuPosition({
      top: openUpward
        ? Math.max(VIEWPORT_GAP, rect.top - MENU_GAP - availableHeight)
        : rect.bottom + MENU_GAP,
      left,
      width,
      maxHeight: availableHeight,
      placement: openUpward ? "top" : "bottom",
    });
  };

  useLayoutEffect(() => {
    if (!isOpen || !mounted) return;

    updateMenuPosition();

    const handleViewportChange = () => {
      updateMenuPosition();
    };

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen, mounted]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      const clickedTrigger = wrapperRef.current?.contains(target);
      const clickedMenu = menuRef.current?.contains(target);

      if (!clickedTrigger && !clickedMenu) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !searchable) return;

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);

    return () => window.clearTimeout(timer);
  }, [isOpen, searchable]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setLocalSearch(nextValue);
    onSearchChange?.(nextValue);
  };

  const closeMenu = () => {
    setIsOpen(false);
    if (!searchValue) {
      setLocalSearch("");
    }
  };

  const menu =
    isOpen && mounted && menuPosition
      ? createPortal(
          <div
            ref={menuRef}
            dir="rtl"
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
              maxHeight: menuPosition.maxHeight,
              zIndex: 9999,
            }}
            className={`overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-2xl shadow-black/15 dark:border-[#353535] dark:bg-[#181818] dark:shadow-black/70 ${
              menuPosition.placement === "bottom"
                ? "animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-150"
                : "animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-150"
            }`}
          >
            {searchable && (
              <div className="border-b border-gray-100 p-2 dark:border-[#2a2a2a]">
                <div className="relative">
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    ref={searchInputRef}
                    type="text"
                    value={localSearch}
                    onChange={handleSearchChange}
                    placeholder="جستجو..."
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 pr-10 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6]/20 dark:border-[#2a2a2a] dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
              </div>
            )}

            <div
              className="overflow-y-auto overscroll-contain"
              style={{
                maxHeight: searchable
                  ? Math.max(100, menuPosition.maxHeight - 58)
                  : menuPosition.maxHeight,
              }}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      closeMenu();
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-right text-sm transition-colors ${
                      value === option.value
                        ? "bg-[#3b82f6]/15 font-medium text-[#3b82f6]"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-700 dark:text-gray-200 dark:hover:bg-[#26364d] dark:hover:text-blue-300"
                    }`}
                  >
                    {option.icon && (
                      <option.icon
                        size={18}
                        className={
                          value === option.value
                            ? "text-[#3b82f6]"
                            : "text-gray-400 dark:text-gray-500"
                        }
                      />
                    )}

                    <span className="min-w-0 flex-1 truncate">
                      {option.label}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-8 text-center text-xs text-gray-500 dark:text-gray-400">
                  گزینه‌ای یافت نشد
                </div>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div ref={wrapperRef} className={`relative ${className}`}>
        {label && (
          <label className="mb-1.5 block text-right text-xs font-medium text-gray-700 dark:text-gray-400">
            {label}
            {required && <span className="mr-1 text-red-500">*</span>}
          </label>
        )}

        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            if (disabled) return;

            setIsOpen((current) => {
              const next = !current;

              if (next) {
                requestAnimationFrame(updateMenuPosition);
              }

              return next;
            });
          }}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-right text-sm outline-none transition-all duration-200 ${
            isOpen
              ? "border-[#3b82f6] ring-4 ring-[#3b82f6]/10"
              : "border-gray-200 hover:border-[#3b82f6]/50 dark:border-[#2a2a2a] dark:hover:border-[#3b82f6]/50"
          } bg-white text-gray-900 dark:bg-[#0f0f0f] dark:text-white ${
            disabled ? "cursor-not-allowed opacity-60" : ""
          }`}
        >
          {selectedOption ? (
            <div className="flex min-w-0 items-center gap-2">
              {selectedOption.icon && (
                <selectedOption.icon
                  size={16}
                  className="shrink-0 text-[#3b82f6]"
                />
              )}

              <span className="truncate">{selectedOption.label}</span>
            </div>
          ) : (
            <span className="truncate text-gray-400 dark:text-gray-500">
              {placeholder}
            </span>
          )}

          <ChevronDown
            className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#3b82f6]" : ""
            }`}
          />
        </button>
      </div>

      {menu}
    </>
  );
}
