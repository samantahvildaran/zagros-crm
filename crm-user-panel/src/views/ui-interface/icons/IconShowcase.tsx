const TILE_CLASS =
  "hs-tooltip-toggle hs-tooltip [--placement:top] w-12.5 h-12.5 flex items-center justify-center rounded-full bg-white border border-border-color text-[18px] hover:text-[22px] hover:text-primary";
const TOOLTIP_CLASS =
  "hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 invisible transition-opacity duration-300 absolute z-90 inline-block px-2 py-1 text-sm text-white bg-gray-900 dark:bg-gray-100 rounded-lg shadow-sm";

const IconShowcase = ({ title, icons }: { title: string; icons: readonly string[] }) => (
  <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
    <div className="p-3 lg:py-6 lg:px-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
        <h1 className="text-gray-900 text-xl font-bold mb-0">{title}</h1>
      </div>
      {/* Start grid */}
      <div className="grid grid-cols-1">
        <div id="hs-tooltip" className="preview-card bg-white rounded-md border border-border-color p-5">
          <div className="pb-5 mb-5 flex items-center xxl:gap-0 gap-3 justify-between flex-wrap">
            <div className="text-[17px] text-dark font-bold">{title}</div>
          </div>
          <div className="flex flex-wrap gap-6">
            {icons.map((icon) => (
              <div key={icon} className={TILE_CLASS}>
                <i className={icon} />
                <div role="tooltip" className={TOOLTIP_CLASS}>
                  {icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End grid */}
    </div>
  </main>
);

export default IconShowcase;
