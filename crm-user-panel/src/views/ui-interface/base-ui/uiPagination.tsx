import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiPagination = () => {
  return (
    <>
      <Breadcrumb title="صفحه‌بندی" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6 items-baseline">
            <PreviewCodeToggle
              title="پیش‌فرض"
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			Pre
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			بعدی
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Next "}
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Default With Icons"
              titleAs="h3"
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-left"></i>
		</a> 
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-right"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                aria-label="قبلی"
              >
                <i className="icon icon-chevron-left" />
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Default with Active"
              titleAs="h4"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			Pre
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-primary text-white hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			بعدی
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-primary text-white hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Next "}
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Default with Active Ghost"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			Pre
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			بعدی
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" Next "}
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Left Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-4 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-left"></i>
		</a> 
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-right"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                aria-label="قبلی"
              >
                <i className="icon icon-chevron-left" />
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Centre Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-4 col-span-12"
              contentClassName="flex justify-center items-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="flex justify-center items-center">
		<div class="inline-flex">
			<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				<i class="icon icon-chevron-left"></i>
			</a> 
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				01
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				02
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				03
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				<i class="icon icon-chevron-right"></i>
			</a>
		</div>
	</div>
	`}
            >
              <div className="inline-flex">
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                  aria-label="قبلی"
                >
                  <i className="icon icon-chevron-left" />
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 01 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 02 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 03 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                  aria-label="بعدی"
                >
                  <i className="icon icon-chevron-right" />
                </Link>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              showCopy={false}
              title="Right Align"
              titleAs="h5"
              titleClassName=""
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="sm:col-span-4 col-span-12"
              contentClassName="flex justify-end items-end"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="flex justify-end items-end">
		<div class="inline-flex">
			<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				02
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				03
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
				<i class="icon icon-chevron-right"></i>
			</a>
		</div>
	</div>
	`}
            >
              <div className="inline-flex">
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                  aria-label="قبلی"
                >
                  <i className="icon icon-chevron-left" />
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 01 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 02 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                >
                  {" 03 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex items-center justify-center text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
                  aria-label="بعدی"
                >
                  <i className="icon icon-chevron-right" />
                </Link>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Custom Pagination"
              titleAs="h5"
              titleClassName=""
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex flex-wrap gap-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex gap-1">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-left me-1"></i> Pre
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-primary text-white hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			...
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			10
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			بعدی<i class="icon icon-chevron-right ms-1"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                <i className="icon icon-chevron-left me-1" />
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-primary text-white hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" ... "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 10 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Next "}
                <i className="icon icon-chevron-right ms-1" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Soft Pagination"
              titleAs="h5"
              titleClassName=""
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex gap-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex gap-1">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			<i class="icon icon-chevron-left"></i>
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			...
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			10
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			<i class="icon icon-chevron-right"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                aria-label="قبلی"
              >
                <i className="icon icon-chevron-left" />
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" ... "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 10 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-lg border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Pagination 1"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex flex-wrap gap-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex gap-1">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			<i class="icon icon-chevron-left me-1"></i> Pre
		</a>
		<a href="#" class="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-primary text-white hover:bg-primary hover:text-white">
			01
		</a>
		<a href="#" class="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			02
		</a>
		<a href="#" class="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			03
		</a>
		<a href="#" class="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			...
		</a>
		<a href="#" class="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			10
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white">
			بعدی<i class="icon icon-chevron-right ms-1"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                <i className="icon icon-chevron-left me-1" />
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-primary text-white hover:bg-primary hover:text-white"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" ... "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 items-center justify-center inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" 10 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color bg-light text-dark hover:bg-primary hover:text-white"
              >
                {" Next "}
                <i className="icon icon-chevron-right ms-1" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Pagination 2"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex gap-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex gap-1">
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			<i class="icon icon-chevron-left"></i>
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary">
			01
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			02
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			03
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			...
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			10
		</a>
		<a href="#" class="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			<i class="icon icon-chevron-right"></i>
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                aria-label="قبلی"
              >
                <i className="icon icon-chevron-left" />
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-primary hover:border-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" ... "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 10 "}
              </Link>{" "}
              <Link
                to="#"
                className="w-7.5 h-7.5 inline-flex items-center justify-center text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Pagination 3"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex">
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			Pre
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color border-b-primary hover:border-b-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary">
			01
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			02
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			03
		</a>
		<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
			بعدی
		</a>
	</div>
	`}
            >
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" Pre "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color border-b-primary hover:border-b-primary bg-primary-50 text-primary hover:bg-primary-50 hover:text-primary"
              >
                {" 01 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 02 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" 03 "}
              </Link>{" "}
              <Link
                to="#"
                className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color hover:border-b-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
              >
                {" Next "}
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Pagination 4"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="inline-flex flex-wrap gap-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="inline-flex gap-1">
		<div>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
				<i class="icon icon-chevrons-left"></i>
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
				<i class="icon icon-chevron-left"></i>
			</a>
		</div>
		<div class="flex">
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-border-color bg-light text-dark hover:text-primary">
				01
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-s-0 border-border-color bg-light text-primary hover:text-primary">
				02
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-s-0 border-border-color bg-light text-dark hover:text-primary">
				03
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-s-0 border-border-color bg-light text-dark hover:text-primary">
				04
			</a>
		</div>   
		<div>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
				<i class="icon icon-chevron-right"></i>
			</a>
			<a href="#" class="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary">
				<i class="icon icon-chevrons-right"></i>
			</a> 
		</div>
	</div>
	`}
            >
              <div>
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                  aria-label="First page"
                >
                  <i className="icon icon-chevrons-left" />
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                  aria-label="قبلی"
                >
                  <i className="icon icon-chevron-left" />
                </Link>
              </div>
              <div className="flex">
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-border-color bg-light text-dark  hover:text-primary"
                >
                  {" 01 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-s-0 border-border-color bg-light text-primary hover:text-primary"
                >
                  {" 02 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-e-0 border-s-0 border-border-color bg-light text-dark hover:text-primary"
                >
                  {" 03 "}
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium first:rounded-s-full last:rounded-e-full rounded-none border border-s-0 border-border-color bg-light text-dark  hover:text-primary"
                >
                  {" 04 "}
                </Link>
              </div>
              <div>
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                  aria-label="بعدی"
                >
                  <i className="icon icon-chevron-right" />
                </Link>{" "}
                <Link
                  to="#"
                  className="px-2 py-1.5 inline-flex text-xs font-medium rounded-full border border-border-color hover:border-primary bg-light text-dark hover:bg-primary-50 hover:text-primary"
                  aria-label="Last page"
                >
                  <i className="icon icon-chevrons-right" />
                </Link>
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

export default UiPagination;
