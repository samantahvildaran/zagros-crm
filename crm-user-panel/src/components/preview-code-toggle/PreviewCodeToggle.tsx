import { useEffect, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import "prismjs/themes/prism.min.css";
import { copyText } from "../../utils/copyText";

type PreviewCodeToggleProps = {
  title: ReactNode;
  // Escaped-free source shown in the code view.
  code: string;
  // Element for the card title.
  titleAs?: "h2" | "h3" | "h4" | "h5" | "div";
  titleClassName?: string;
  // "sm" on the chart, form and table pages; "xs" on the UI pages.
  buttonSize?: "xs" | "sm";
  headerClassName?: string;
  buttonClassName?: string;
  // Corner radius of the card (a few pages use rounded-xl).
  cardRadiusClassName?: string;
  cardClassName?: string;
  contentClassName?: string;
  // Extra props for the preview container (e.g. an id, or drop-list handlers).
  contentProps?: Omit<ComponentPropsWithRef<"div">, "className" | "children">;
  codeMaxHeightClassName?: string;
  preClassName?: string;
  codeClassName?: string;
  copyButtonClassName?: string;
  showCopy?: boolean;
  blankLineBeforeCode?: boolean;
  // Card content between the header and the preview, shown in both views (e.g. a toolbar).
  beforeContent?: ReactNode;
  children: ReactNode;
};

const COPIED_MS = 1500;
const HEADER_CLASS = "pb-5 mb-5 flex items-center xxl:gap-0 gap-3 justify-between flex-wrap";
const PRE_CLASS = "relative mt-4 p-0! bg-dark text-gray-100 text-sm overflow-hidden";
const codeClass = (maxHeight: string) =>
  `language-html block w-full ${maxHeight} mb-[-42px] mt-[-10px]! overflow-auto p-4 pr-16`;
// The Copy button matches the toggle size (text-xs on UI pages, text-sm on forms, tables, charts).
const copyButtonClass = (size: "xs" | "sm") =>
  `sticky float-end top-3 right-3 z-10 bg-gray-800 text-white ${size === "sm" ? "text-sm" : "text-xs"} px-2.5 py-1.5 rounded-md hover:bg-gray-700 flex items-center gap-1`;
const buttonClass = (size: "xs" | "sm") =>
  `flex items-center gap-2 border py-1.5 px-2.5 ${size === "sm" ? "text-sm" : "text-xs"} border-border-color font-semibold rounded-md bg-light-200 dark:bg-gray-100 focus:bg-primary focus:border-primary focus:text-white text-gray-900 dark:text-dark dark:focus:text-dark`;

const PreviewCodeToggle = ({
  title,
  code,
  titleAs: Title = "h2",
  titleClassName = "text-gray-900 text-lg font-bold mb-0",
  buttonSize = "xs",
  headerClassName = HEADER_CLASS,
  buttonClassName,
  cardRadiusClassName = "rounded-md",
  cardClassName,
  contentClassName,
  contentProps,
  codeMaxHeightClassName = "max-h-[450px]",
  preClassName = PRE_CLASS,
  codeClassName,
  copyButtonClassName,
  showCopy = true,
  blankLineBeforeCode = false,
  beforeContent,
  children,
}: PreviewCodeToggleProps) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyCode = async () => {
    if (await copyText(code)) setCopied(true);
  };

  return (
    <div
      className={`preview-card bg-white ${cardRadiusClassName} border border-border-color p-5${cardClassName ? ` ${cardClassName}` : ""}`}
    >
      <div className={headerClassName}>
        <Title className={titleClassName}>{title}</Title>
        <button
          type="button"
          aria-pressed={showCode}
          onClick={() => setShowCode((shown) => !shown)}
          className={buttonClassName ?? buttonClass(buttonSize)}
        >
          <i className="icon icon-eye" />
          <span className="code-btn">{showCode ? "Show Preview" : "Show Code"}</span>
        </button>
      </div>
      {beforeContent}
      <div
        {...contentProps}
        className={`preview-content${contentClassName ? ` ${contentClassName}` : ""}${showCode ? " hidden" : ""}`}
      >
        {children}
      </div>
      <pre className={`code${showCode ? "" : " hidden"} ${preClassName}`}>
        {"\t"}
        {showCopy && (
          <>
            <button type="button" onClick={copyCode} className={copyButtonClassName ?? copyButtonClass(buttonSize)}>
              <i className="icon icon-copy" />
              <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
            </button>
            {blankLineBeforeCode ? "\n\n\t" : "\n\t"}
          </>
        )}
        <code className={codeClassName ?? codeClass(codeMaxHeightClassName)}>{code}</code>
        {"\n\t"}
      </pre>
    </div>
  );
};

export default PreviewCodeToggle;
