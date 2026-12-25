import { createElement, type ComponentType } from "react";
import { components, type CSSObjectWithLabel, type GroupBase, type InputProps } from "react-select";
import SelectDropdownIndicator from "./SelectDropdownIndicator";

export type SelectOption = {
  value: string;
  label: string;
  color?: string | null;
  isDisabled?: boolean;
};

// The search field remains a real input. On opening a menu, its accessible
// placeholder is shown even when the option list is short.
const SearchInput = <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
  props: InputProps<Option, IsMulti, Group>,
) => createElement(components.Input as unknown as ComponentType<InputProps<Option, IsMulti, Group>>, {
  ...props,
  placeholder: props.selectProps.menuIsOpen && props.selectProps.isSearchable ? "جستجو" : undefined,
} as InputProps<Option, IsMulti, Group>);

export const selectComponents = {
  DropdownIndicator: SelectDropdownIndicator,
  IndicatorSeparator: null,
  Input: SearchInput,
};

// Shared react-select setup: unstyled + class hooks for custom.css, and the menu
// portaled to <body> so Preline modals (overflow hidden, z-index 99999) can't clip it.
export const baseSelectProps = {
  unstyled: true,
  classNamePrefix: "dc-select",
  menuPortalTarget: typeof document !== "undefined" ? document.body : undefined,
  menuPosition: "fixed" as const,
  menuPlacement: "auto" as const,
  isRtl: true,
  menuShouldScrollIntoView: false,
  styles: {
    container: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      // Keep compact toolbar selects from collapsing to the caret only. Full-width
      // fields still expand through their w-full/className, while very narrow
      // parents can shrink the control below this value.
      minWidth: "min(160px, 100%)",
      maxWidth: "100%",
      boxSizing: "border-box",
      direction: "rtl",
    }),
    control: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      minWidth: 0,
      maxWidth: "100%",
      boxSizing: "border-box",
      direction: "rtl",
    }),
    valueContainer: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      // Do not force the value area to width: 0. Compact selects (for example
      // the 15/30/50 page-size picker) otherwise collapse to the caret while
      // the selected option still exists internally.
      flex: "1 1 auto",
      width: "auto",
      minWidth: 0,
      maxWidth: "100%",
      overflow: "hidden",
      boxSizing: "border-box",
    }),
    singleValue: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      minWidth: 0,
      maxWidth: "100%",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    }),
    input: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      minWidth: 0,
      maxWidth: "100%",
      direction: "rtl",
      textAlign: "right",
    }),
    indicatorsContainer: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      flexShrink: 0,
    }),
    menuPortal: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      zIndex: 999999,
      direction: "rtl",
      textAlign: "right",
      boxSizing: "border-box",
    }),
    menu: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      direction: "rtl",
      textAlign: "right",
      minWidth: 0,
      maxWidth: "calc(100vw - 16px)",
      boxSizing: "border-box",
    }),
    menuList: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      overflowX: "hidden",
      boxSizing: "border-box",
    }),
    option: (base: CSSObjectWithLabel): CSSObjectWithLabel => ({
      ...base,
      minWidth: 0,
      maxWidth: "100%",
      boxSizing: "border-box",
      direction: "rtl",
      textAlign: "right",
      overflowWrap: "normal",
      wordBreak: "normal",
    }),
  },
};

export const SEARCH_THRESHOLD = 8;

export const selectClassName = (hasError: boolean, className: string) =>
  ["dc-select", hasError && "dc-select--invalid", className].filter(Boolean).join(" ");
