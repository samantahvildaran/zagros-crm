import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiNavTabs = () => {
  return (
    <>
      <Breadcrumb title="Nav Tabs" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PreviewCodeToggle
              title="Top line tabs"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content"> 
        <div class="mb-4">
            <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active" id="tab-1" aria-selected="true" data-hs-tab="#tab-01" aria-controls="tab-01" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none" id="tab-2" aria-selected="false" data-hs-tab="#tab-02" aria-controls="tab-02" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none" id="tab-3" aria-selected="false" data-hs-tab="#tab-03" aria-controls="tab-03" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-01" role="tabpanel" aria-labelledby="tab-1">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-02" class="hidden" role="tabpanel" aria-labelledby="tab-2">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-03" class="hidden" role="tabpanel" aria-labelledby="tab-3">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>  
    `}
            >
              <div className="mb-4">
                <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-1"
                    aria-selected="true"
                    data-hs-tab="#tab-01"
                    aria-controls="tab-01"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-2"
                    aria-selected="false"
                    data-hs-tab="#tab-02"
                    aria-controls="tab-02"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-3"
                    aria-selected="false"
                    data-hs-tab="#tab-03"
                    aria-controls="tab-03"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-01" role="tabpanel" aria-labelledby="tab-1">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-02" className="hidden" role="tabpanel" aria-labelledby="tab-2">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-03" className="hidden" role="tabpanel" aria-labelledby="tab-3">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Bottom line tabs"
              titleAs="h3"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active" id="tab-4" aria-selected="true" data-hs-tab="#tab-04" aria-controls="tab-04" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none" id="tab-5" aria-selected="false" data-hs-tab="#tab-05" aria-controls="tab-05" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none" id="tab-6" aria-selected="false" data-hs-tab="#tab-06" aria-controls="tab-06" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-04" role="tabpanel" aria-labelledby="tab-4">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-05" class="hidden" role="tabpanel" aria-labelledby="tab-5">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-06" class="hidden" role="tabpanel" aria-labelledby="tab-6">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-4"
                    aria-selected="true"
                    data-hs-tab="#tab-04"
                    aria-controls="tab-04"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-5"
                    aria-selected="false"
                    data-hs-tab="#tab-05"
                    aria-controls="tab-05"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-6"
                    aria-selected="false"
                    data-hs-tab="#tab-06"
                    aria-controls="tab-06"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-04" role="tabpanel" aria-labelledby="tab-4">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-05" className="hidden" role="tabpanel" aria-labelledby="tab-5">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-06" className="hidden" role="tabpanel" aria-labelledby="tab-6">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Top line justified"
              titleAs="h4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex justify-between gap-x-1" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active" id="tab-7" aria-selected="true" data-hs-tab="#tab-07" aria-controls="tab-07" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none" id="tab-8" aria-selected="false" data-hs-tab="#tab-08" aria-controls="tab-08" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none" id="tab-9" aria-selected="false" data-hs-tab="#tab-09" aria-controls="tab-09" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-07" role="tabpanel" aria-labelledby="tab-7">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-08" class="hidden" role="tabpanel" aria-labelledby="tab-8">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-09" class="hidden" role="tabpanel" aria-labelledby="tab-9">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav
                  className="flex justify-between gap-x-1"
                  aria-label="تب‌ها"
                  role="tablist"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-7"
                    aria-selected="true"
                    data-hs-tab="#tab-07"
                    aria-controls="tab-07"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-8"
                    aria-selected="false"
                    data-hs-tab="#tab-08"
                    aria-controls="tab-08"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-t-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-t-prim focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-9"
                    aria-selected="false"
                    data-hs-tab="#tab-09"
                    aria-controls="tab-09"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-07" role="tabpanel" aria-labelledby="tab-7">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-08" className="hidden" role="tabpanel" aria-labelledby="tab-8">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-09" className="hidden" role="tabpanel" aria-labelledby="tab-9">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Bottom line justified"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex justify-between gap-x-1" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active" id="tab-10" aria-selected="true" data-hs-tab="#tab-010" aria-controls="tab-010" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none" id="tab-11" aria-selected="false" data-hs-tab="#tab-011" aria-controls="tab-011" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none" id="tab-12" aria-selected="false" data-hs-tab="#tab-012" aria-controls="tab-012" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-010" role="tabpanel" aria-labelledby="tab-10">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-011" class="hidden" role="tabpanel" aria-labelledby="tab-11">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-012" class="hidden" role="tabpanel" aria-labelledby="tab-12">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav
                  className="flex justify-between gap-x-1"
                  aria-label="تب‌ها"
                  role="tablist"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-10"
                    aria-selected="true"
                    data-hs-tab="#tab-010"
                    aria-controls="tab-010"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-primary disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-11"
                    aria-selected="false"
                    data-hs-tab="#tab-011"
                    aria-controls="tab-011"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:border-primary hs-tab-active:text-primary border-b-2 border-transparent  whitespace-nowrap hover:text-primary hover:border-b-primary focus:outline-hidden focus:text-blue-600 disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-12"
                    aria-selected="false"
                    data-hs-tab="#tab-012"
                    aria-controls="tab-012"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-010" role="tabpanel" aria-labelledby="tab-10">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-011" className="hidden" role="tabpanel" aria-labelledby="tab-11">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-012" className="hidden" role="tabpanel" aria-labelledby="tab-12">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Solid tabs"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active" id="tab-13" aria-selected="true" data-hs-tab="#tab-013" aria-controls="tab-013" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-14" aria-selected="false" data-hs-tab="#tab-014" aria-controls="tab-014" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-15" aria-selected="false" data-hs-tab="#tab-015" aria-controls="tab-015" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-013" role="tabpanel" aria-labelledby="tab-13">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-014" class="hidden" role="tabpanel" aria-labelledby="tab-14">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-015" class="hidden" role="tabpanel" aria-labelledby="tab-15">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:border-primary hs-tab-active:text-white dark:hs-tab-active:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white dark:hover:text-dark focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-13"
                    aria-selected="true"
                    data-hs-tab="#tab-013"
                    aria-controls="tab-013"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:border-primary hs-tab-active:text-white dark:hs-tab-active:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white dark:hover:text-dark focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-14"
                    aria-selected="false"
                    data-hs-tab="#tab-014"
                    aria-controls="tab-014"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:border-primary hs-tab-active:text-white dark:hs-tab-active:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white dark:hover:text-dark focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-15"
                    aria-selected="false"
                    data-hs-tab="#tab-015"
                    aria-controls="tab-015"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-013" role="tabpanel" aria-labelledby="tab-13">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-014" className="hidden" role="tabpanel" aria-labelledby="tab-14">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-015" className="hidden" role="tabpanel" aria-labelledby="tab-15">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Solid justified"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex justify-between gap-x-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active" id="tab-16" aria-selected="true" data-hs-tab="#tab-016" aria-controls="tab-016" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-17" aria-selected="false" data-hs-tab="#tab-017" aria-controls="tab-017" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-18" aria-selected="false" data-hs-tab="#tab-018" aria-controls="tab-018" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-016" role="tabpanel" aria-labelledby="tab-16">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-017" class="hidden" role="tabpanel" aria-labelledby="tab-17">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-018" class="hidden" role="tabpanel" aria-labelledby="tab-18">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav
                  className="flex flex-wrap justify-between gap-2"
                  aria-label="تب‌ها"
                  role="tablist"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white hs-tab-active:border-primary dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-16"
                    aria-selected="true"
                    data-hs-tab="#tab-016"
                    aria-controls="tab-016"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent hs-tab-active:border-primary dark:hs-tab-active:text-dark dark:hover:text-dark  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-17"
                    aria-selected="false"
                    data-hs-tab="#tab-017"
                    aria-controls="tab-017"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold hs-tab-active:bg-primary hs-tab-active:text-white border-t-2 border-transparent hs-tab-active:border-primary dark:hs-tab-active:text-dark dark:hover:text-dark  whitespace-nowrap hover:bg-primary hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-18"
                    aria-selected="false"
                    data-hs-tab="#tab-018"
                    aria-controls="tab-018"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-016" role="tabpanel" aria-labelledby="tab-16">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-017" className="hidden" role="tabpanel" aria-labelledby="tab-17">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-018" className="hidden" role="tabpanel" aria-labelledby="tab-18">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Solid Rounded"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active" id="tab-19" aria-selected="true" data-hs-tab="#tab-019" aria-controls="tab-019" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-20" aria-selected="false" data-hs-tab="#tab-020" aria-controls="tab-020" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-21" aria-selected="false" data-hs-tab="#tab-021" aria-controls="tab-021" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-019" role="tabpanel" aria-labelledby="tab-19">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-020" class="hidden" role="tabpanel" aria-labelledby="tab-20">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-021" class="hidden" role="tabpanel" aria-labelledby="tab-21">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-19"
                    aria-selected="true"
                    data-hs-tab="#tab-019"
                    aria-controls="tab-019"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-20"
                    aria-selected="false"
                    data-hs-tab="#tab-020"
                    aria-controls="tab-020"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-21"
                    aria-selected="false"
                    data-hs-tab="#tab-021"
                    aria-controls="tab-021"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-019" role="tabpanel" aria-labelledby="tab-19">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-020" className="hidden" role="tabpanel" aria-labelledby="tab-20">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-021" className="hidden" role="tabpanel" aria-labelledby="tab-21">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Rounded justified"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex justify-between gap-x-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active" id="tab-22" aria-selected="true" data-hs-tab="#tab-022" aria-controls="tab-022" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-23" aria-selected="false" data-hs-tab="#tab-023" aria-controls="tab-023" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none" id="tab-24" aria-selected="false" data-hs-tab="#tab-024" aria-controls="tab-024" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-022" role="tabpanel" aria-labelledby="tab-22">
                <p> This is the item's tab 1 body. </p>
            </div>
            <div id="tab-023" class="hidden" role="tabpanel" aria-labelledby="tab-23">
                <p> This is the item's tab 2 body. </p>
            </div>
            <div id="tab-024" class="hidden" role="tabpanel" aria-labelledby="tab-24">
                <p> This is the item's tab 3 body. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav
                  className="flex flex-wrap justify-between gap-2"
                  aria-label="تب‌ها"
                  role="tablist"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none active"
                    id="tab-22"
                    aria-selected="true"
                    data-hs-tab="#tab-022"
                    aria-controls="tab-022"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-23"
                    aria-selected="false"
                    data-hs-tab="#tab-023"
                    aria-controls="tab-023"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-full hs-tab-active:bg-success hs-tab-active:text-white dark:hs-tab-active:text-dark dark:hover:text-dark border-t-2 border-transparent  whitespace-nowrap hover:bg-success hover:text-white focus:outline-hidden focus:text-white disabled:opacity-50 disabled:pointer-events-none"
                    id="tab-24"
                    aria-selected="false"
                    data-hs-tab="#tab-024"
                    aria-controls="tab-024"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-022" role="tabpanel" aria-labelledby="tab-22">
                  <p>{" This is the item's tab 1 body. "}</p>
                </div>
                <div id="tab-023" className="hidden" role="tabpanel" aria-labelledby="tab-23">
                  <p>{" This is the item's tab 2 body. "}</p>
                </div>
                <div id="tab-024" className="hidden" role="tabpanel" aria-labelledby="tab-24">
                  <p>{" This is the item's tab 3 body. "}</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Static Tabs"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
            <button type="button" class="py-2 px-4 rounded-lg border border-border-color  whitespace-nowrap" aria-selected="false" role="tab">
                فعال
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap" aria-selected="false" role="tab">
                پیوند
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap" aria-selected="false" role="tab">
                پیوند
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap pointer-none" aria-selected="false" role="tab" disabled>
                Disabled
            </button>
        </nav>
    </div>
    `}
            >
              <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button
                  type="button"
                  className="py-2 px-4 rounded-lg border border-border-color  whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Active "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Link "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Link "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent  whitespace-nowrap pointer-none"
                  aria-selected="false"
                  role="tab"
                  disabled
                >
                  {" Disabled "}
                </button>
              </nav>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Static Pills"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
            <button type="button" class="py-2 px-4 rounded-lg border bg-primary text-white whitespace-nowrap" aria-selected="false" role="tab">
                فعال
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap" aria-selected="false" role="tab">
                پیوند
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap" aria-selected="false" role="tab">
                پیوند
            </button>
            <button type="button" class="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap pointer-none" aria-selected="false" role="tab" disabled>
                Disabled
            </button>
        </nav>
    </div>
    `}
            >
              <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button
                  type="button"
                  className="py-2 px-4 rounded-lg bg-primary text-white whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Active "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Link "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap"
                  aria-selected="false"
                  role="tab"
                >
                  {" Link "}
                </button>{" "}
                <button
                  type="button"
                  className="py-2 px-4 rounded-full border-t-2 border-transparent whitespace-nowrap pointer-none"
                  aria-selected="false"
                  role="tab"
                  disabled
                >
                  {" Disabled "}
                </button>
              </nav>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Default Nav Tabs"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary active" id="tab-25" aria-selected="true" data-hs-tab="#tab-025" aria-controls="tab-025" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-26" aria-selected="false" data-hs-tab="#tab-026" aria-controls="tab-026" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-27" aria-selected="false" data-hs-tab="#tab-027" aria-controls="tab-027" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-025" role="tabpanel" aria-labelledby="tab-25">
                <p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. </p>
            </div>
            <div id="tab-026" class="hidden" role="tabpanel" aria-labelledby="tab-26">
                <p> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. </p>
            </div>
            <div id="tab-027" class="hidden" role="tabpanel" aria-labelledby="tab-27">
                <p> There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav className="flex flex-wrap gap-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary active"
                    id="tab-25"
                    aria-selected="true"
                    data-hs-tab="#tab-025"
                    aria-controls="tab-025"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-26"
                    aria-selected="false"
                    data-hs-tab="#tab-026"
                    aria-controls="tab-026"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-27"
                    aria-selected="false"
                    data-hs-tab="#tab-027"
                    aria-controls="tab-027"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-025" role="tabpanel" aria-labelledby="tab-25">
                  <p>
                    {
                      " Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. "
                    }
                  </p>
                </div>
                <div id="tab-026" className="hidden" role="tabpanel" aria-labelledby="tab-26">
                  <p>
                    {
                      " Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. "
                    }
                  </p>
                </div>
                <div id="tab-027" className="hidden" role="tabpanel" aria-labelledby="tab-27">
                  <p>
                    {
                      " There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. "
                    }
                  </p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Justified Nav Tabs"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content">
        <div class="mb-4">
            <nav class="flex justify-between gap-x-2" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap hover:bg-primary hover:text-white active" id="tab-28" aria-selected="true" data-hs-tab="#tab-028" aria-controls="tab-028" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap hover:bg-primary hover:text-white" id="tab-29" aria-selected="false" data-hs-tab="#tab-029" aria-controls="tab-029" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap hover:bg-primary hover:text-white" id="tab-30" aria-selected="false" data-hs-tab="#tab-030" aria-controls="tab-030" role="tab">
                    پیام‌ها
                </button>
            </nav>
        </div> 
        <div>
            <div id="tab-028" role="tabpanel" aria-labelledby="tab-28">
                <p> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. </p>
            </div>
            <div id="tab-029" class="hidden" role="tabpanel" aria-labelledby="tab-29">
                <p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries </p>
            </div>
            <div id="tab-030" class="hidden" role="tabpanel" aria-labelledby="tab-30">
                <p> There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <nav
                  className="flex flex-wrap justify-between gap-2"
                  aria-label="تب‌ها"
                  role="tablist"
                  aria-orientation="horizontal"
                >
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap dark:hs-tab-active:text-dark dark:hover:text-dark hover:bg-primary hover:text-white active"
                    id="tab-28"
                    aria-selected="true"
                    data-hs-tab="#tab-028"
                    aria-controls="tab-028"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap dark:hs-tab-active:text-dark dark:hover:text-dark hover:bg-primary hover:text-white"
                    id="tab-29"
                    aria-selected="false"
                    data-hs-tab="#tab-029"
                    aria-controls="tab-029"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:bg-primary whitespace-nowrap dark:hs-tab-active:text-dark dark:hover:text-dark hover:bg-primary hover:text-white"
                    id="tab-30"
                    aria-selected="false"
                    data-hs-tab="#tab-030"
                    aria-controls="tab-030"
                    role="tab"
                  >
                    {" Messages "}
                  </button>
                </nav>
              </div>
              <div>
                <div id="tab-028" role="tabpanel" aria-labelledby="tab-28">
                  <p>
                    {
                      " Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. "
                    }
                  </p>
                </div>
                <div id="tab-029" className="hidden" role="tabpanel" aria-labelledby="tab-29">
                  <p>
                    {
                      " Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries "
                    }
                  </p>
                </div>
                <div id="tab-030" className="hidden" role="tabpanel" aria-labelledby="tab-30">
                  <p>
                    {
                      " There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. "
                    }
                  </p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Vertical alignment with lists"
              titleAs="h5"
              titleClassName=""
              contentClassName="grid grid-cols-12 gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content grid grid-cols-1 md:grid-cols-12 gap-4"> 
        <div class="col-span-3">
            <nav class="flex flex-col" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary active" id="tab-31" aria-selected="true" data-hs-tab="#tab-031" aria-controls="tab-031" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-32" aria-selected="false" data-hs-tab="#tab-032" aria-controls="tab-032" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-33" aria-selected="false" data-hs-tab="#tab-033" aria-controls="tab-033" role="tab">
                    About
                </button>
            </nav>
        </div> 
        <div class="col-span-9">
            <div id="tab-031" role="tabpanel" aria-labelledby="tab-31">
                <p> There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. </p>
            </div>
            <div id="tab-032" class="hidden" role="tabpanel" aria-labelledby="tab-32">
                <p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. </p>
            </div>
            <div id="tab-033" class="hidden" role="tabpanel" aria-labelledby="tab-33">
                <p> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="xl:col-span-3 lg:col-span-4 md:col-span-3 col-span-12">
                <nav className="flex flex-col" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary dark:hs-tab-active:text-dark dark:hover:text-dark whitespace-nowrap hover:border-primary hover:text-primary active"
                    id="tab-31"
                    aria-selected="true"
                    data-hs-tab="#tab-031"
                    aria-controls="tab-031"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary dark:hs-tab-active:text-dark dark:hover:text-dark whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-32"
                    aria-selected="false"
                    data-hs-tab="#tab-032"
                    aria-controls="tab-032"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-primary hs-tab-active:border hs-tab-active:border-primary  whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-33"
                    aria-selected="false"
                    data-hs-tab="#tab-033"
                    aria-controls="tab-033"
                    role="tab"
                  >
                    {" About "}
                  </button>
                </nav>
              </div>
              <div className="xl:col-span-9 lg:col-span-8 md:col-span-9 col-span-12">
                <div id="tab-031" role="tabpanel" aria-labelledby="tab-31">
                  <p>
                    {
                      " There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything. "
                    }
                  </p>
                </div>
                <div id="tab-032" className="hidden" role="tabpanel" aria-labelledby="tab-32">
                  <p>
                    {
                      " Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. "
                    }
                  </p>
                </div>
                <div id="tab-033" className="hidden" role="tabpanel" aria-labelledby="tab-33">
                  <p>
                    {
                      " Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. "
                    }
                  </p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Vertical alignment with links"
              titleAs="h5"
              titleClassName=""
              contentClassName="grid grid-cols-12 gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="preview-content grid grid-cols-1 md:grid-cols-12 gap-4">
        <div class="col-span-3">
            <nav class="flex flex-col" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border hs-tab-active:bg-primary whitespace-nowrap hover:border-primary hover:text-primary active" id="tab-34" aria-selected="true" data-hs-tab="#tab-034" aria-controls="tab-034" role="tab">
                    خانه
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border hs-tab-active:bg-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-35" aria-selected="false" data-hs-tab="#tab-035" aria-controls="tab-035" role="tab">
                    پروفایل
                </button>
                <button type="button" class="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border hs-tab-active:bg-primary whitespace-nowrap hover:border-primary hover:text-primary" id="tab-36" aria-selected="false" data-hs-tab="#tab-036" aria-controls="tab-036" role="tab">
                    About
                </button>
            </nav>
        </div> 
        <div class="col-span-9">
            <div id="tab-034" role="tabpanel" aria-labelledby="tab-34">
                <p> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. </p>
            </div>
            <div id="tab-035" class="hidden" role="tabpanel" aria-labelledby="tab-35">
                <p> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. </p>
            </div>
            <div id="tab-036" class="hidden" role="tabpanel" aria-labelledby="tab-36">
                <p> Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. </p>
            </div>
        </div>
    </div>
    `}
            >
              <div className="xl:col-span-3 lg:col-span-4 md:col-span-3 col-span-12">
                <nav className="flex flex-col" aria-label="تب‌ها" role="tablist" aria-orientation="horizontal">
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border-primary hs-tab-active:bg-primary whitespace-nowrap dark:hs-tab-active:text-dark dark:hover:text-dark hover:border-primary hover:text-primary active"
                    id="tab-34"
                    aria-selected="true"
                    data-hs-tab="#tab-034"
                    aria-controls="tab-034"
                    role="tab"
                  >
                    {" Home "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border-primary hs-tab-active:bg-primary dark:hs-tab-active:text-dark dark:hover:text-dark whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-35"
                    aria-selected="false"
                    data-hs-tab="#tab-035"
                    aria-controls="tab-035"
                    role="tab"
                  >
                    {" Profile "}
                  </button>{" "}
                  <button
                    type="button"
                    className="py-2 px-4 hs-tab-active:font-semibold rounded-lg hs-tab-active:text-white hs-tab-active:border-primary hs-tab-active:bg-primary dark:hs-tab-active:text-dark dark:hover:text-dark whitespace-nowrap hover:border-primary hover:text-primary"
                    id="tab-36"
                    aria-selected="false"
                    data-hs-tab="#tab-036"
                    aria-controls="tab-036"
                    role="tab"
                  >
                    {" About "}
                  </button>
                </nav>
              </div>
              <div className="xl:col-span-9 lg:col-span-8 md:col-span-9 col-span-12">
                <div id="tab-034" role="tabpanel" aria-labelledby="tab-34">
                  <p>
                    {
                      " Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries. "
                    }
                  </p>
                </div>
                <div id="tab-035" className="hidden" role="tabpanel" aria-labelledby="tab-35">
                  <p>
                    {
                      " Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. "
                    }
                  </p>
                </div>
                <div id="tab-036" className="hidden" role="tabpanel" aria-labelledby="tab-36">
                  <p>
                    {
                      " Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, Making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur. "
                    }
                  </p>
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

export default UiNavTabs;
