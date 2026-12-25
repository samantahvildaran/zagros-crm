import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiButtons = () => {
  return (
    <>
      <Breadcrumb title="دکمه‌ها" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-6">
            <PreviewCodeToggle
              title="Primary Buttons Sizes"
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-end flex-wrap gap-12"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-12">
			<button type="button" class="btn-sm bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white">Button</button>
			<button type="button" class="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white">Button</button>
			<button type="button" class="btn-lg bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white">Button</button> 
		</div>
		`}
            >
              <button
                type="button"
                className="btn-sm bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                Button
              </button>{" "}
              <button
                type="button"
                className="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                Button
              </button>{" "}
              <button
                type="button"
                className="btn-lg bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                Button
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Circular Buttons Sizes"
              titleAs="h3"
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-end gap-12"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-12">
			<button type="button" class="w-7.5 h-7.5 flex justify-center items-center bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"><i class="icon icon-chevron-right"></i></button>
			<button type="button" class="w-8.75 h-8.75 flex justify-center items-center bg-primary border border-primary text-white text-center text-lg hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"><i class="icon icon-chevron-right"></i></button>
			<button type="button" class="w-11 h-11 flex justify-center items-center bg-primary border border-primary text-white text-center text-xl hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"><i class="icon icon-chevron-right"></i></button> 
		</div>
		`}
            >
              <button
                type="button"
                className="w-7.5 h-7.5 flex justify-center items-center bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="w-8.75 h-8.75 flex justify-center items-center bg-primary border border-primary text-white text-lg text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="w-11 h-11 flex justify-center items-center bg-primary border border-primary text-white  text-xl text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full cursor-pointer"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </button>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* Start grid */}
          <div className="grid grid-cols-1 gap-6">
            <PreviewCodeToggle
              title="Default Buttons"
              titleAs="h4"
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white">اصلی</button>
			<button type="button" class="btn bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white">تیره</button>
			<button type="button" class="btn bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark">روشن</button>
			<button type="button" class="btn bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white">اطلاعات</button>
			<button type="button" class="btn bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white">هشدار</button>
			<button type="button" class="btn bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white">موفق</button>
			<button type="button" class="btn bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:hover:text-dark!"
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Outline Buttons"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-transparent border border-primary text-primary text-center hover:bg-primary-100">اصلی</button>
			<button type="button" class="btn bg-transparent border border-dark text-dark text-center hover:bg-gray-100">تیره</button>
			<button type="button" class="btn bg-transparent border border-border-color text-gray-700 text-center hover:bg-light-100">روشن</button>
			<button type="button" class="btn bg-transparent border border-info text-info text-center hover:bg-info-100">اطلاعات</button>
			<button type="button" class="btn bg-transparent border border-warning text-warning text-center hover:bg-warning-100">هشدار</button>
			<button type="button" class="btn bg-transparent border border-success text-success text-center hover:bg-success-100">موفق</button>
			<button type="button" class="btn bg-transparent border border-danger text-danger text-center hover:bg-danger-100">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-transparent border border-primary text-primary text-center hover:bg-primary-100"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-dark text-dark text-center hover:bg-gray-100"
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-border-color text-gray-700 text-center hover:bg-light-100"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-info text-info text-center hover:bg-info-100"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-warning text-warning text-center hover:bg-warning-100"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-success text-success text-center hover:bg-success-100"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-danger text-danger text-center hover:bg-danger-100"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Ghost Buttons"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200">اصلی</button>
			<button type="button" class="btn bg-gray-100 border border-dark text-dark text-center hover:bg-gray-200">تیره</button>
			<button type="button" class="btn bg-light-100 border border-border-color text-dark text-center hover:bg-gray-200">روشن</button>
			<button type="button" class="btn bg-info-100 border border-info text-info text-center hover:bg-info-200">اطلاعات</button>
			<button type="button" class="btn bg-warning-100 border border-warning text-warning text-center hover:bg-warning-200">هشدار</button>
			<button type="button" class="btn bg-success-100 border border-success text-success text-center hover:bg-success-200">موفق</button>
			<button type="button" class="btn bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-gray-100 border border-dark text-dark text-center hover:bg-gray-200 "
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-light-100 border border-border-color text-dark text-center hover:bg-gray-200 dark:hover:text-dark!"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-info-100 border border-info text-info text-center hover:bg-info-200"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-warning-100 border border-warning text-warning text-center hover:bg-warning-200"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-success-100 border border-success text-success text-center hover:bg-success-200"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Rounded Buttons"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full">اصلی</button>
			<button type="button" class="btn bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white rounded-full">تیره</button>
			<button type="button" class="btn bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark rounded-full">روشن</button>
			<button type="button" class="btn bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white rounded-full">اطلاعات</button>
			<button type="button" class="btn bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white rounded-full">هشدار</button>
			<button type="button" class="btn bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white rounded-full">موفق</button>
			<button type="button" class="btn bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white rounded-full">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white rounded-full"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white rounded-full dark:hover:text-dark!"
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark rounded-full"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white rounded-full"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white rounded-full"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white rounded-full"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white rounded-full"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Outline Round Buttons"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-transparent border border-primary text-primary text-center hover:bg-primary-100 rounded-full">اصلی</button>
			<button type="button" class="btn bg-transparent border border-dark text-dark text-center hover:bg-gray-100 rounded-full">تیره</button>
			<button type="button" class="btn bg-transparent border border-border-color text-gray-700 text-center hover:bg-light-100 rounded-full">روشن</button>
			<button type="button" class="btn bg-transparent border border-info text-info text-center hover:bg-info-100 rounded-full">اطلاعات</button>
			<button type="button" class="btn bg-transparent border border-warning text-warning text-center hover:bg-warning-100 rounded-full">هشدار</button>
			<button type="button" class="btn bg-transparent border border-success text-success text-center hover:bg-success-100 rounded-full">موفق</button>
			<button type="button" class="btn bg-transparent border border-danger text-danger text-center hover:bg-danger-100 rounded-full">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-transparent border border-primary text-primary text-center hover:bg-primary-100 rounded-full"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-dark text-dark text-center hover:bg-gray-100 rounded-full"
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-border-color text-gray-700 text-center hover:bg-light-100 rounded-full"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-info text-info text-center hover:bg-info-100 rounded-full"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-warning text-warning text-center hover:bg-warning-100 rounded-full"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-success text-success text-center hover:bg-success-100 rounded-full"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-transparent border border-danger text-danger text-center hover:bg-danger-100 rounded-full"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Ghost Round Buttons"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full">اصلی</button>
			<button type="button" class="btn bg-gray-100 border border-dark text-dark text-center hover:bg-gray-200 rounded-full">تیره</button>
			<button type="button" class="btn bg-light-100 border border-border-color text-dark text-center hover:bg-gray-200 rounded-full">روشن</button>
			<button type="button" class="btn bg-info-100 border border-info text-info text-center hover:bg-info-200 rounded-full">اطلاعات</button>
			<button type="button" class="btn bg-warning-100 border border-warning text-warning text-center hover:bg-warning-200 rounded-full">هشدار</button>
			<button type="button" class="btn bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full">موفق</button>
			<button type="button" class="btn bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full">خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"
              >
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn bg-gray-100 border border-dark text-dark text-center hover:bg-gray-200 rounded-full"
              >
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn bg-light-100 border border-border-color text-dark text-center hover:bg-gray-200 rounded-full dark:hover:text-dark!"
              >
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn bg-info-100 border border-info text-info text-center hover:bg-info-200 rounded-full"
              >
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn bg-warning-100 border border-warning text-warning text-center hover:bg-warning-200 rounded-full"
              >
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"
              >
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"
              >
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Default Buttons with Left Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"><i class="icon icon-chevron-left"></i>اصلی</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white"><i class="icon icon-chevron-left"></i>تیره</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark"><i class="icon icon-chevron-left"></i>روشن</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white"><i class="icon icon-chevron-left"></i>اطلاعات</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white"><i class="icon icon-chevron-left"></i>هشدار</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white"><i class="icon icon-chevron-left"></i>موفق</button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white"><i class="icon icon-chevron-left"></i>خطا</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                <i className="icon icon-chevron-left" />
                اصلی
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:hover:text-dark!"
              >
                <i className="icon icon-chevron-left" />
                تیره
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark"
              >
                <i className="icon icon-chevron-left" />
                روشن
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white"
              >
                <i className="icon icon-chevron-left" />
                اطلاعات
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white"
              >
                <i className="icon icon-chevron-left" />
                هشدار
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white"
              >
                <i className="icon icon-chevron-left" />
                موفق
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white"
              >
                <i className="icon icon-chevron-left" />
                خطا
              </button>
            </PreviewCodeToggle>
            <PreviewCodeToggle
              title="Default Buttons with Right Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex flex-wrap items-end gap-9"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
		<div class="flex items-end gap-9">
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white">اصلی<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white">تیره<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark">روشن<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white">اطلاعات<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white">هشدار<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white">موفق<i class="icon icon-chevron-right"></i></button>
			<button type="button" class="btn flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white">خطا<i class="icon icon-chevron-right"></i></button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-primary border border-primary text-white text-center hover:bg-primary-hover hover:border-primary-hover hover:text-white"
              >
                اصلی
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:hover:text-dark!"
              >
                تیره
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:border-light-800 hover:text-dark"
              >
                روشن
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-info border border-info text-white text-center hover:bg-info-800 hover:border-info-800 hover:text-white"
              >
                اطلاعات
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-warning border border-warning text-white text-center hover:bg-warning-800 hover:border-warning-800 hover:text-white"
              >
                هشدار
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:border-success-800 hover:text-white"
              >
                موفق
                <i className="icon icon-chevron-right" />
              </button>{" "}
              <button
                type="button"
                className="btn flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:border-danger-800 hover:text-white"
              >
                خطا
                <i className="icon icon-chevron-right" />
              </button>
            </PreviewCodeToggle>
          </div>
          {/* end card */}
        </div>
      </main>
    </>
  );
};

export default UiButtons;
