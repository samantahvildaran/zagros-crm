import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const CODE_CLASS = "language-html block w-full max-h-[250px] mb-[-42px] mt-[-10px]! p-4 pr-16";
const PRE_CLASS = "relative mt-4 p-0! bg-dark text-gray-100 text-sm overflow-auto";

const UiPopovers = () => {
  return (
    <>
      <Breadcrumb title="پاپ‌اورها" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              preClassName={PRE_CLASS}
              codeClassName="language-html block w-full max-h-[250px] p-4 pr-16"
              title="Four Directions"
              cardClassName="md:col-span-6 col-span-12"
              contentClassName="flex flex-wrap justify-center sm:justify-start gap-2"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex flex-wrap justify-center sm:justify-start gap-2">

	<div class="hs-tooltip [--trigger:focus] [--placement:top]">
		<button type="button"
		class="btn hs-tooltip-toggle bg-transparent border border-primary text-primary hover:bg-primary-100 focus:bg-primary-100">
		Popover Top
		</button>

		<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
		<div class="px-3 py-2 border-b border-border-color rounded-t-lg">
			<h5 class="font-semibold text-gray-900">Popover Top</h5>
		</div>
		<div class="px-3 py-2">
			<p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
		</div>
		</div>
	</div>

	<div class="hs-tooltip [--trigger:focus] [--placement:bottom]">
		<button type="button"
		class="btn hs-tooltip-toggle bg-transparent border border-primary text-primary hover:bg-primary-100 focus:bg-primary-100">
		Popover Bottom
		</button>

		<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
		<div class="px-3 py-2 border-b border-border-color rounded-t-lg">
			<h5 class="font-semibold text-gray-900">Popover Bottom</h5>
		</div>
		<div class="px-3 py-2">
			<p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
		</div>
		<div data-popper-arrow></div>
		</div>
	</div>

	</div>
	`}
            >
              <div className="hs-tooltip [--trigger:focus] [--placement:top]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle bg-transparent border border-primary text-primary text-center hover:bg-primary-100 focus:bg-primary-100"
                >
                  Popover Top
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h3 className="font-semibold text-gray-900">Popover Top</h3>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus] [--placement:bottom]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle bg-transparent border border-primary text-primary text-center hover:bg-primary-100 focus:bg-primary-100"
                >
                  Popover Bottom
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h4 className="font-semibold text-gray-900">Popover Bottom</h4>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                  <div data-popper-arrow="" />
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus] [--placement:right]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle bg-transparent border border-primary text-primary text-center hover:bg-primary-100 focus:bg-primary-100"
                >
                  Popover Right
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h5 className="font-semibold text-gray-900">Popover Right</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                  <div data-popper-arrow="" />
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus] [--placement:left]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle bg-transparent border border-primary text-primary text-center hover:bg-primary-100 focus:bg-primary-100"
                >
                  Popover Left
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h5 className="font-semibold text-gray-900">Popover Left</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                  <div data-popper-arrow="" />
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              blankLineBeforeCode
              preClassName={PRE_CLASS}
              codeClassName={CODE_CLASS}
              title="Hover and Click Toggle"
              titleAs="h5"
              titleClassName=""
              cardClassName="md:col-span-6 col-span-12"
              contentClassName="flex flex-wrap justify-center sm:justify-start gap-2"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-wrap justify-center sm:justify-start gap-2">

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-primary border border-primary text-white hover:bg-primary-900 focus:bg-primary-900">
			Click to toggle popover
			</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-border-color rounded-t-lg">
					<h5 class="font-semibold text-gray-900">Popover Title</h5>
				</div>
				<div class="px-3 py-2">
					<p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
				</div>
			</div>
		</div>

		<div class="hs-tooltip [--trigger:hover]">
			<button type="button" class="btn hs-tooltip-toggle bg-primary border border-primary text-white hover:bg-primary-900">
			On Hover Tooltip
			</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-border-color rounded-t-lg">
					<h5 class="font-semibold text-gray-900">Popover Title</h5>
				</div>
				<div class="px-3 py-2">
					<p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:text-white focus:bg-primary-900"
                >
                  Click to toggle popover
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h5 className="font-semibold text-gray-900">Popover Title</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:hover]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:text-white "
                >
                  On Hover Tooltip
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-border-color rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-white border-b border-border-color rounded-t-lg ">
                    <h5 className="font-semibold text-gray-900">Popover Title</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>این هم یک محتوای نمونه برای نمایش این بخش.</p>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              preClassName={PRE_CLASS}
              codeClassName={CODE_CLASS}
              title="Colored Popovers"
              titleAs="h5"
              titleClassName=""
              cardClassName="md:col-span-6 col-span-12"
              contentClassName="flex flex-wrap sm:flex-row flex-col items-center justify-center sm:justify-start gap-2"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-wrap sm:flex-row flex-col items-center justify-center sm:justify-start gap-2">

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-primary text-white hover:bg-primary-900">اصلی</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-primary border border-primary rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-white dark:border-dark rounded-t-lg">
					<h5 class="font-semibold text-white">Primary Background</h5>
				</div>
				<div class="px-3 py-2">
					<p>Popover with primary background.</p>
				</div>
			</div>
		</div>

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-info text-white hover:bg-info-900">اطلاعات</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-info border border-info rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-white dark:border-dark rounded-t-lg">
					<h5 class="font-semibold text-white">Info Background</h5>
				</div>
				<div class="px-3 py-2">
					<p>Popover with info background.</p>
				</div>
			</div>
		</div>

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-warning text-white hover:bg-warning-900">هشدار</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-warning border border-warning rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-white dark:border-dark rounded-t-lg">
					<h5 class="font-semibold text-white">Warning Background</h5>
				</div>
				<div class="px-3 py-2">
					<p>Popover with warning background.</p>
				</div>
			</div>
		</div>

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-success text-white hover:bg-success-900">موفق</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-success border border-success rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-white dark:border-dark rounded-t-lg">
					<h5 class="font-semibold text-white">Success Background</h5>
				</div>
				<div class="px-3 py-2">
					<p>Popover with success background.</p>
				</div>
			</div>
		</div>

		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-danger text-white hover:bg-danger-900">خطر</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-danger border border-danger rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-white dark:border-dark rounded-t-lg">
					<h5 class="font-semibold text-white">Danger Background</h5>
				</div>
				<div class="px-3 py-2">
					<p>Popover with danger background.</p>
				</div>
			</div>
		</div>

	</div>
	`}
            >
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-primary  text-white text-center hover:bg-primary-900 hover:text-white "
                >
                  اصلی
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-primary border border-primary rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-primary border-b border-white dark:border-dark rounded-t-lg ">
                    <h5 className="font-semibold text-white">Primary Background</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>Popover with primary background.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-info text-white text-center hover:bg-info-900 hover:text-white "
                >
                  اطلاعات
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-info border border-info rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-info border-b border-white dark:border-dark rounded-t-lg ">
                    <h5 className="font-semibold text-white">Info Background</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>Popover with info background.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-warning text-white text-center hover:bg-warning-900 hover:text-white "
                >
                  هشدار
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-warning border border-warning rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-warning border-b border-white dark:border-dark rounded-t-lg ">
                    <h5 className="font-semibold text-white">Warning Background</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>Popover with warning background.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-success text-white text-center hover:bg-success-900 hover:text-white "
                >
                  موفق
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-success border border-success rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-success border-b border-white dark:border-dark rounded-t-lg ">
                    <h5 className="font-semibold text-white">Success Background</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>Popover with success background.</p>
                  </div>
                </div>
              </div>
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-danger text-white text-center hover:bg-danger-900 hover:text-white "
                >
                  خطر
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-danger border border-danger rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-danger border-b border-white dark:border-dark rounded-t-lg ">
                    <h5 className="font-semibold text-white">Danger Background</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>Popover with danger background.</p>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              preClassName={PRE_CLASS}
              codeClassName={CODE_CLASS}
              title="Disabled Elements"
              titleAs="h5"
              titleClassName=""
              cardClassName="md:col-span-6 col-span-12"
              contentClassName="flex flex-wrap justify-center sm:justify-start gap-2"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-wrap justify-center sm:justify-start gap-2">
		<div class="hs-tooltip [--trigger:focus]">
			<button type="button" class="btn hs-tooltip-toggle bg-primary border border-primary text-white text-center hover:bg-primary-900 cursor-not-allowed" disabled> Disabled Button</button>
			<div class="hs-tooltip-content absolute z-10 invisible opacity-0 inline-block w-64 text-sm text-white transition-opacity duration-300 bg-primary border border-primary rounded-lg shadow-sm hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
				<div class="px-3 py-2 border-b border-border-color rounded-t-lg">
					<h5 class="font-semibold text-white">Disabled Popover</h5>
				</div>
				<div class="px-3 py-2">
					<p>This popover button is disabled.</p>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-tooltip [--trigger:focus]">
                <button
                  type="button"
                  className="btn hs-tooltip-toggle  bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:text-white cursor-not-allowed"
                  disabled
                >
                  Disabled Button
                </button>
                <div className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible absolute z-10 invisible inline-block w-64 text-sm text-white transition-opacity duration-300 bg-primary border border-primary rounded-lg shadow-sm opacity-0">
                  <div className="px-3 py-2 bg-primary border-b border-border-color rounded-t-lg ">
                    <h5 className="font-semibold text-white">Disabled Popover</h5>
                  </div>
                  <div className="px-3 py-2">
                    <p>This popover button is disabled.</p>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* end grid */}
        </div>
      </main>
    </>
  );
};

export default UiPopovers;
