import CopyrightNotice from "./CopyrightNotice";

const CommonFooter = () => {
  return (
    <footer className="px-4 lg:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] border-t text-[var(--text-tertiary)] bg-[var(--surface-card)] border-[var(--border-subtle)]">
      <CopyrightNotice />
    </footer>
  );
};

export default CommonFooter;
