import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiDropdowns = () => {
  return (
    <>
      <Breadcrumb title="منوهای کشویی" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Basic Dropdown"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="text-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="text-center">
		<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
			<button type="button" class="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
				منوی کشویی<i class="icon-chevron-down"></i>
			</button> 
			<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						عملیات
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Another Action
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Other Action
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Seperate Action
					</a>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                <button
                  type="button"
                  className="hs-dropdown-toggle cursor-pointer py-1.75 px-4 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="منوی کشویی"
                >
                  {" Dropdown"}
                  <i className="icon-chevron-down" />
                </button>
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Another Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Other Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Seperate Action "}
                    </Link>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Dropdown with Divider"
              titleAs="h3"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="text-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="text-center">
		<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
			<button type="button" class="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
				منوی کشویی<i class="icon-chevron-down"></i>
			</button> 
			<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1 divide-y divide-border-color" role="menu" aria-orientation="vertical">
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						عملیات
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Another Action
					</a>
				</div>
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						عملیات
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Another Action
					</a>
				</div>
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						عملیات
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						Another Action
					</a>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                <button
                  type="button"
                  className="hs-dropdown-toggle cursor-pointer py-1.75 px-4 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="منوی کشویی"
                >
                  {" Dropdown"}
                  <i className="icon-chevron-down" />
                </button>
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1 divide-y divide-border-color"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Another Action "}
                    </Link>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Another Action "}
                    </Link>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {" Another Action "}
                    </Link>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Dropdown with Icons"
              titleAs="h4"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="text-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="text-center">
		<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
			<button type="button" class="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
				منوی کشویی<i class="icon-chevron-down"></i>
			</button> 
			<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						<i class="icon-eye text-gray-900 me-2"></i>مشاهده جزئیات
					</a>
					<a class="flex items-center hover:bg-primary-50  px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white" href="#">
						<i class="icon-pencil-line me-2"></i>ویرایش
					</a>
					<a class="flex items-center hover:bg-primary-50  px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white" href="#">
						<i class="icon-trash-2 text-gray-900 me-2"></i>حذف
					</a>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                <button
                  type="button"
                  className="hs-dropdown-toggle cursor-pointer py-1.75 px-4 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="منوی کشویی"
                >
                  {" Dropdown"}
                  <i className="icon-chevron-down" />
                </button>
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      <i className="icon-eye me-2" />
                      {"View Details "}
                    </Link>{" "}
                    <Link
                      className="flex items-center hover:bg-primary-50  px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      <i className="icon-pencil-line me-2" />
                      {"Edit "}
                    </Link>{" "}
                    <Link
                      className="flex items-center hover:bg-primary-50  px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      <i className="icon-trash-2 me-2" />
                      {"Delete "}
                    </Link>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Dropdown with Simple Header"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="text-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="text-center">
		<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
			<button type="button" class="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
				منوی کشویی<i class="icon-chevron-down"></i>
			</button> 
			<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1 divide-y divide-border-color" role="menu" aria-orientation="vertical">
				<div class="py-3 px-6 text-start">
					<p class="mb-1">Signed as</p>
					<p class="font-semibold text-gray-900">admin@example.com</p>
				</div>
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						پروفایل
					</a>
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						تنظیمات
					</a>
				</div>
				<div class="p-2 space-y-1">
					<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white" href="#">
						خروج
					</a>
				</div>
			</div>
		</div>
	</div>
	`}
            >
              <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                <button
                  type="button"
                  className="hs-dropdown-toggle cursor-pointer py-1.75 px-4 inline-flex items-center gap-x-2 text-sm font-normal rounded-lg border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="منوی کشویی"
                >
                  {" Dropdown"}
                  <i className="icon-chevron-down" />
                </button>
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1 divide-y divide-border-color"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="py-3 px-6 text-start">
                    <p className="mb-1">Signed as</p>
                    <p className="font-semibold text-gray-900">admin@example.com</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {"Profile "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {"Settings "}
                    </Link>
                  </div>
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:bg-light hover:text-primary focus:outline-hidden hover:bg-primary-50 focus:bg-white"
                      to="#"
                    >
                      {"Sign out "}
                    </Link>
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

export default UiDropdowns;
