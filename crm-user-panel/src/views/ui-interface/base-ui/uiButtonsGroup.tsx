import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiButtonsGroup = () => {
  return (
    <>
      <Breadcrumb title="Buttons Group" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-baseline">
            <PreviewCodeToggle
              title="Basic"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
		<div class="inline-flex">
			<button type="button" class="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white">
				Button
			</button>
			<button type="button" class="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white">
				Button
			</button>
			<button type="button" class="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white">
				Button
			</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white dark:hover:text-white!"
              >
                {" Button "}
              </button>{" "}
              <button
                type="button"
                className="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white dark:hover:text-white!"
              >
                {" Button "}
              </button>{" "}
              <button
                type="button"
                className="btn inline-flex text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white dark:hover:text-white!"
              >
                {" Button "}
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Icons Only"
              titleAs="h3"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
		<div class="inline-flex">
			<button type="button" class="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white">
				<i class="icon icon-chevron-left"></i>
			</button> 
			<button type="button" class="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white">
				<i class="icon icon-chevron-right"></i>
			</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white dark:hover:text-white!"
                aria-label="قبلی"
              >
                <i className="icon icon-chevron-left" />
              </button>{" "}
              <button
                type="button"
                className="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark hover:bg-dark hover:text-white dark:hover:text-white!"
                aria-label="بعدی"
              >
                <i className="icon icon-chevron-right" />
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="With Count"
              titleAs="h4"
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
		<div class="inline-flex">
			<button type="button" class="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-900">
				<i class="icon icon-file me-1"></i> فاکتورها
			</button>
			</button>
			<button type="button" class="btn text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-900">
				10
			</button>
		</div>
		`}
            >
              <button
                type="button"
                className="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-900"
              >
                <i className="icon icon-file me-1" />
                {" Invoices "}
              </button>{" "}
              <button
                type="button"
                className="btn text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-900"
              >
                {" 10 "}
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="With Dropdown"
              titleAs="h5"
              titleClassName=""
              contentClassName="inline-flex"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
		<div class="inline-flex"> 
			<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
				<div class="inline-flex">
					<button type="button" class="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark">
						ذخیره تغییرات
					</button> 
					<button type="button" class="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-800 focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
						<i class="icon-chevron-down"></i>
					</button>
				</div>  
				<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
					<div class="p-2 space-y-1">
						<a class="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white" href="#">
							عملیات
						</a>
						<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white" href="#">
							Another Action
						</a>
						<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white" href="#">
							Other Action
						</a>
						<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white" href="#">
							Seperate Action
						</a>
					</div>
				</div>
			</div> 
		</div>
		`}
            >
              <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                <div className="inline-flex">
                  <button
                    type="button"
                    className="btn inline-flex items-center justify-center text-sm font-semibold first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-dark"
                  >
                    {" Save Changes "}
                  </button>{" "}
                  <button
                    type="button"
                    className="hs-dropdown-toggle cursor-pointer py-1.75 px-2 inline-flex items-center gap-x-2 text-sm font-normal first:rounded-s-lg last:rounded-e-lg rounded-none border border-border-color bg-light text-gray-800 focus:outline-hidden focus:white"
                    aria-haspopup="menu"
                    aria-expanded="false"
                    aria-label="منوی کشویی"
                  >
                    <i className="icon-chevron-down" />
                  </button>
                </div>
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color shadow rounded-lg mt-2 z-1"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="p-2 space-y-1">
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      {" Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      {" Another Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      {" Other Action "}
                    </Link>{" "}
                    <Link
                      className="flex items-center px-4 py-1.75 rounded-lg text-sm text-gray-900 hover:text-primary hover:bg-light focus:outline-hidden focus:bg-white"
                      to="#"
                    >
                      {" Seperate Action "}
                    </Link>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiButtonsGroup;
