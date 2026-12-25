import AmountInput from "../../../components/amount-input/AmountInput";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Select from "../../../components/select/Select";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const TIME_OPTIONS = { enableTime: true, noCalendar: true, dateFormat: "H:i" };

const FormElements = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">اجزای فرم</h1>
          </div>
          {/* Start Grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Input Text Field Type"
              buttonSize="sm"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
    <div class="preview-content grid grid-cols-1 lg:grid-cols-3">
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Simple Input</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Label Input</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="hs-leading-icon" class="block text-sm font-medium mb-2 text-dark">عبارت جستجو را وارد کنید</label> 
            <div class="relative">
                <input type="search" name="hs-leading-icon" class="form-input border pl-9! w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="جستجو">
                <div class="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-4">
                    <i class="icon icon-search"></i>
                </div>
            </div>
        </div> 
        <div class="mb-4">
            <label for="hs-leading-icon" class="block text-sm font-medium mb-2 text-dark">Valid Input</label>
            <div class="relative">
                <input type="text" id="hs-validation-name-error" name="hs-validation-name-error" class="form-input border block w-full border-success rounded-md sm:text-sm focus:border-success focus:ring-success" required="" aria-describedby="hs-validation-name-error-helper">
                <div class="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                    <i class="icon icon-check text-success"></i>
                </div>
            </div>
        </div> 
        <div class="mb-4">
            <label for="hs-leading-icon" class="block text-sm font-medium mb-2 text-dark">Invalid Input</label>
            <div class="relative">
                <input type="text" id="hs-validation-name-error" name="hs-validation-name-error" class="form-input border block w-full border-danger rounded-md sm:text-sm focus:border-danger focus:ring-danger" required="" aria-describedby="hs-validation-name-error-helper">
                <div class="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                    <i class="icon icon-octagon-alert text-danger"></i>
                </div>
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Rounded Input</label>
            <input type="text" class="form-input border px-4.5 block w-full bg-white border-border-color rounded-full focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="Rounded Input">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Placeholder</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Disabled</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none cursor-not-allowed" placeholder="Disabled" readonly="">
        </div> 
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Readonly</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none cursor-not-allowed" placeholder="Readonly" readonly="">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">مقدار</label>
            <input type="text" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="" value="Value">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Textarea</label>
            <textarea class="border py-2.5 px-2.5 sm:py-2.5 sm:px-2.5 block w-full bg-light border-border-color rounded-md sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" rows="3" placeholder="متن نمونه برای این کادر"></textarea>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">انتخاب</label>
            <select class="border py-3 px-4 pe-9 block w-full bg-light border-border-color rounded-md text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none">
                <option selected="">Open this select menu</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
            </select>
        </div> 
    </div>
    `}
            >
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="simple-input" className="block text-sm font-medium mb-2 text-dark">
                  Simple Input
                </label>{" "}
                <input
                  id="simple-input"
                  type="text"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="label-input" className="block text-sm font-medium mb-2 text-dark">
                  Label Input
                </label>{" "}
                <input
                  id="label-input"
                  type="text"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="search-input" className="block text-sm font-medium mb-2 text-dark">
                  Type Search
                </label>
                <div className="relative">
                  <input
                    id="search-input"
                    type="search"
                    name="hs-leading-icon"
                    className="pl-8! form-input-icon form-input border block rounded-md w-full bg-white border-border-color focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                    placeholder="جستجو"
                  />
                  <div className="absolute top-1/2 start-2.5 -translate-y-1/2 pointer-events-none">
                    <i className="icon icon-search" />
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="hs-validation-name-error" className="block text-sm font-medium mb-2 text-dark">
                  Valid Input
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="hs-validation-name-error"
                    name="hs-validation-name-error"
                    className="form-input border block w-full border-success rounded-md sm:text-sm focus:border-success focus:ring-0 focus:outline-none focus:border-border-color"
                    required
                    aria-describedby="hs-validation-name-error"
                  />
                  <div className="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                    <i className="icon icon-check text-success" />
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="hs-validation-name-error2" className="block text-sm font-medium mb-2 text-dark">
                  Invalid Input
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="hs-validation-name-error2"
                    name="hs-validation-name-error2"
                    className="form-input border block w-full border-danger rounded-md sm:text-sm focus:border-danger focus:ring-0 focus:outline-none focus:border-border-color"
                    required
                    aria-describedby="hs-validation-name-error2"
                  />
                  <div className="absolute inset-y-0 end-0 flex items-center pointer-events-none pe-3">
                    <i className="icon icon-octagon-alert text-danger" />
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="rounded-input" className="block text-sm font-medium mb-2 text-dark">
                  Rounded Input
                </label>{" "}
                <input
                  type="text"
                  id="rounded-input"
                  className="form-input border px-4.5 block w-full bg-white border-border-color rounded-full focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder="Rounded Input"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="placeholder-input" className="block text-sm font-medium mb-2 text-dark">
                  Placeholder
                </label>{" "}
                <input
                  type="text"
                  id="placeholder-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder="placeholder"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="disabled-input" className="block text-sm font-medium mb-2 text-dark">
                  Disabled
                </label>{" "}
                <input
                  type="text"
                  id="disabled-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none cursor-not-allowed focus:outline-none focus:border-border-color"
                  placeholder="Disabled"
                  readOnly
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="readonly-input" className="block text-sm font-medium mb-2 text-dark">
                  Readonly
                </label>{" "}
                <input
                  type="text"
                  id="readonly-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none cursor-not-allowed focus:outline-none focus:border-border-color"
                  placeholder="Readonly"
                  readOnly
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="value-input" className="block text-sm font-medium mb-2 text-dark">
                  مقدار
                </label>{" "}
                <input
                  type="text"
                  id="value-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder=""
                  defaultValue="Value"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="textarea-input" className="block text-sm font-medium mb-2 text-dark">
                  Textarea
                </label>{" "}
                <textarea
                  id="textarea-input"
                  className="border py-2.5 px-2.5 sm:py-2.5 sm:px-2.5 block w-full bg-white border-border-color rounded-md sm:text-sm text-sm focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  rows={3}
                  placeholder=""
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="select-input" className="block text-sm font-medium mb-2 text-dark">
                  انتخاب
                </label>{" "}
                <Select
                  inputId="select-input"
                  options={[
                    { value: "Open this select menu", label: "Open this select menu" },
                    { value: "1", label: "1" },
                    { value: "2", label: "2" },
                    { value: "3", label: "3" },
                  ]}
                  defaultValue="Open this select menu"
                />
              </div>
            </PreviewCodeToggle>
            {/* end col */}
            <PreviewCodeToggle
              title="Input Types"
              titleAs="h3"
              buttonSize="sm"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
    <div class="preview-content grid grid-cols-1 lg:grid-cols-3">
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">ایمیل</label>
            <input type="email" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="email@xyz.com">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">رمز عبور</label>
            <div class="relative">
                <input id="hs-toggle-password" type="password" class="form-input border bg-white pe-10 block w-full border-border-color rounded-md sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="Enter password" value="12345qwerty">
                <button type="button" data-hs-toggle-password='{ "target": "#hs-toggle-password" }' class="absolute inset-y-0 end-0 flex items-center z-20 px-3 cursor-pointer rounded-e-md focus:outline-hidden focus:text-blue-600">
                    <i class="icon icon-eye hidden hs-password-active:block"></i> 
                    <i class="icon icon-eye-off hs-password-active:hidden"></i> 
                </button> 
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">File</label>
            <input type="file" name="file-input" id="file-input" class="block w-full bg-light border border-border-color shadow-sm rounded-md text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none file:bg-light file:border-0 file:me-4 file:py-1.75 file:px-3 dark:file:bg-gray-200 dark:file:text-dark">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Url</label>
            <input type="url" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="http://example.com">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Tel</label>
            <input type="url" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none" placeholder="+1100-2031-1233">
        </div> 
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">تاریخ</label>
            <input type="date" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Month</label>
            <input type="month" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Week</label>
            <input type="week" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">زمان</label>
            <input type="time" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Date Time Local</label>
            <input type="datetime-local" class="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none">
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Color picker</label>
            <input type="color" class="form-input h-10 block w-full bg-light border border-border-color cursor-pointer rounded-md disabled:opacity-50 disabled:pointer-events-none" id="hs-color-input" value="#2563eb" title="Choose your color">
        </div> 
    </div>
    `}
            >
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="email-input" className="block text-sm font-medium mb-2 text-dark">
                  ایمیل
                </label>{" "}
                <input
                  type="email"
                  id="email-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder="email@xyz.com"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="hs-toggle-password" className="block text-sm font-medium mb-2 text-dark">
                  رمز عبور
                </label>
                <div className="relative">
                  <input
                    id="hs-toggle-password"
                    type="password"
                    className="form-input border bg-white pe-10 block w-full border-border-color rounded-md sm:text-sm disabled:opacity-50 disabled:pointer-events-none focus:ring-0 focus:outline-none focus:border-border-color"
                    placeholder="Enter password"
                    autoComplete="current-password"
                    defaultValue="12345qwerty"
                  />{" "}
                  <button
                    type="button"
                    data-hs-toggle-password={'{ "target": "#hs-toggle-password" }'}
                    className="absolute inset-y-0 end-0 flex items-center z-20 px-3 cursor-pointer rounded-e-md focus:outline-hidden focus:text-blue-600"
                    aria-label="مشاهده"
                  >
                    <i className="icon icon-eye hidden hs-password-active:block" />{" "}
                    <i className="icon icon-eye-off hs-password-active:hidden" />
                  </button>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="file-input" className="block text-sm font-medium mb-2 text-dark">
                  File
                </label>{" "}
                <input
                  type="file"
                  name="file-input"
                  id="file-input"
                  className="block w-full bg-light border border-border-color rounded-md text-sm file:px-3 file:py-2 file:me-4 file:border-0 file:bg-light dark:file:bg-gray-200 dark:file:text-darkfocus:z-10 focus:outline-none focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="url-input" className="block text-sm font-medium mb-2 text-dark">
                  Url
                </label>{" "}
                <input
                  type="url"
                  id="url-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder="http://example.com"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="tel-input" className="block text-sm font-medium mb-2 text-dark">
                  Tel
                </label>{" "}
                <input
                  type="url"
                  id="tel-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  placeholder="+1100-2031-1233"
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="date-input" className="block text-sm font-medium mb-2 text-dark">
                  تاریخ
                </label>{" "}
                <FlatpickrInput
                  id="date-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md disabled:opacity-50 disabled:pointer-events-none focus:ring-0 focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d.m.y" }}
                  placeholder=""
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="datetime-input" className="block text-sm font-medium mb-2 text-dark">
                  Date & Time
                </label>{" "}
                <FlatpickrInput
                  id="datetime-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d.m.y H:i", enableTime: true }}
                  placeholder=""
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="time-input" className="block text-sm font-medium mb-2 text-dark">
                  زمان
                </label>{" "}
                <FlatpickrInput
                  id="time-input"
                  className="form-input border block w-full bg-white border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={TIME_OPTIONS}
                />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4">
                <label htmlFor="color-input" className="block text-sm font-medium mb-2 text-dark">
                  Color picker
                </label>{" "}
                <input
                  type="color"
                  id="color-input"
                  className="form-input h-10 block w-full bg-white border border-border-color cursor-pointer rounded-md disabled:opacity-50 focus:ring-0 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  title="Choose your color"
                  defaultValue="#2563eb"
                />
              </div>
              <div className="col-span-12">
                <label htmlFor="basic-range-slider-usage" className="block text-sm font-medium mb-2 text-dark">
                  اسلایدر بازه
                </label>{" "}
                <input
                  type="range"
                  className={
                    "w-full border-0 bg-transparent cursor-pointer appearance-none disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden form-input focus:ring-0 focus:outline-none focus:border-border-color\r\n                                    [&::-webkit-slider-thumb]:w-2.5\r\n                                    [&::-webkit-slider-thumb]:h-2.5 \r\n                                    [&::-webkit-slider-thumb]:-mt-0.5\r\n                                    [&::-webkit-slider-thumb]:appearance-none\r\n                                    [&::-webkit-slider-thumb]:bg-white\r\n                                    [&::-webkit-slider-thumb]:shadow-[0_0_0_4px_rgba(37,99,235,1)]\r\n                                    [&::-webkit-slider-thumb]:rounded-full\r\n                                    [&::-webkit-slider-thumb]:transition-all\r\n                                    [&::-webkit-slider-thumb]:duration-150\r\n                                    [&::-webkit-slider-thumb]:ease-in-out \r\n\r\n                                    [&::-moz-range-thumb]:w-2.5 \r\n                                    [&::-moz-range-thumb]:appearance-none\r\n                                    [&::-moz-range-thumb]:bg-white\r\n                                    [&::-moz-range-thumb]:border-4\r\n                                    [&::-moz-range-thumb]:border-blue-600\r\n                                    [&::-moz-range-thumb]:rounded-full\r\n                                    [&::-moz-range-thumb]:transition-all\r\n                                    [&::-moz-range-thumb]:duration-150\r\n                                    [&::-moz-range-thumb]:ease-in-out\r\n\r\n                                    [&::-webkit-slider-runnable-track]:w-full \r\n                                    [&::-webkit-slider-runnable-track]:bg-gray-100\r\n                                    [&::-webkit-slider-runnable-track]:rounded-full \r\n\r\n                                    [&::-moz-range-track]:w-full \r\n                                    [&::-moz-range-track]:bg-gray-100\r\n                                    [&::-moz-range-track]:rounded-full"
                  }
                  id="basic-range-slider-usage"
                  aria-orientation="horizontal"
                />
              </div>
            </PreviewCodeToggle>
            {/* end col */}
            <PreviewCodeToggle
              title="Input Group"
              titleAs="h4"
              buttonSize="sm"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
    <div class="preview-content grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="input-group flex items-center">
                <span class="border bg-light border-border-color rounded-l-md form-input">@</span>
                <input type="text" class="form-input border bg-white border-border-color rounded-r-md block w-full placeholder:text-gray-400" placeholder="Username">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Group Right</label>
            <div class="input-group flex items-center">
                <input type="text" class="form-input border bg-white border-border-color rounded-s-md block w-full placeholder:text-gray-400" placeholder="Recipient's">
                <span class="border bg-light border-border-color rounded-e-lg form-input">@example.com</span>
            </div>
        </div> 
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">URL Example</label>
            <div class="input-group flex items-center">
                <span class="border bg-light border-border-color rounded-l-md form-input">https://example.com/users/</span>
                <input type="text" class="form-input border bg-white border-border-color rounded-r-md block w-full placeholder:text-gray-400" placeholder="">
            </div>
        </div> 
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="input-group flex items-center">
                <span class="border bg-light border-border-color rounded-l-md form-input">$</span>
                <input type="text" class="form-input border bg-white border-border-color rounded-r-md block w-full placeholder:text-gray-400" placeholder="123">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="input-group flex items-center">
                <span class="border bg-light border-border-color rounded-l-md form-input">$</span>
                <span class="border bg-light border-border-color form-input">0.00</span>
                <input type="text" class="form-input border bg-white border-border-color rounded-r-md block w-full placeholder:text-gray-400" placeholder="123">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="input-group flex items-center">
                <span class="border bg-light border-border-color rounded-l-md form-input">$</span>
                <input type="text" class="form-input border bg-white border-border-color block w-full placeholder:text-gray-400" placeholder="123">
                <span class="border bg-light border-border-color rounded-r-md form-input">.00</span>
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="flex rounded-md">
                <span class="form-input inline-flex items-center min-w-fit rounded-s-md border border-e-0 border-border-color bg-light">
                    <span class="flex">
                        <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-info focus:ring-info dark:checked:bg-info dark:checked:border-info" id="hs-input-group-with-checkbox">
                        <label for="hs-input-group-with-checkbox" class="sr-only">Checkbox</label>
                    </span>
                </span>
                <input type="text" name="hs-input-with-add-on-url-checkbox" id="hs-input-with-add-on-url-checkbox" class="form-input border pe-11 block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="Checkbox">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="flex rounded-md">
                <span class="px-4 inline-flex items-center min-w-fit rounded-s-md border border-e-0 border-border-color bg-light">
                    <span class="flex">
                        <input type="radio" class="border shrink-0 border-border-color rounded-full text-blue-600 focus:ring-blue-500 dark:checked:bg-blue-500 dark:checked:border-blue-500" id="hs-input-group-with-radio">
                        <label for="hs-input-group-with-radio" class="sr-only">رادیویی</label>
                    </span>
                </span>
                <input type="text" name="hs-input-with-add-on-url-radio" id="hs-input-with-add-on-url-radio" class="form-input border pe-11 block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="رادیویی">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="flex rounded-md">
                <button type="button" class="form-input inline-flex rounded-s-md rounded-none justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm">
                    Button
                </button> 
                <input type="text" id="hs-trailing-button-add-on-multiple-add-ons" name="hs-trailing-button-add-on-multiple-add-ons" class="form-input border block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:ring-0 focus:ring-primary">
            </div>
        </div>
        <div class="mb-4">
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">گروه چپ</label>
            <div class="flex rounded-md">
                <button type="button" class="form-input inline-flex rounded-s-md rounded-none justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm">
                    Button
                </button>
                <button type="button" class="form-input inline-flex rounded-none   justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm">
                    Button
                </button>
                <input type="text" id="hs-trailing-button-add-on-multiple-add-ons" name="hs-trailing-button-add-on-multiple-add-ons" class="form-input border block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:ring-0 focus:ring-primary">
            </div>
        </div>
        <div class="mb-4">
            <label for="hs-inline-leading-select-label" class="block text-sm font-medium mb-2 dark:text-white">Phone number</label>
            <div class="relative">
                <input type="text" id="hs-inline-leading-select-label" name="inline-add-on" class="border py-2.5 sm:py-3 px-4 ps-40 block w-full border-border-color rounded-md sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="+1 (000) 000-0000">
                <div class="absolute inset-y-0 start-0 flex items-center ps-px">
                    <label for="hs-inline-leading-select-country" class="sr-only">کشور</label>
                    <select id="hs-inline-leading-select-country" name="hs-inline-leading-select-country" class="block w-full border-transparent rounded-md focus:ring-blue-600 focus:border-blue-600">
                        <option>منوی کشویی</option>
                        <option>Dropdown 1</option>
                        <option>Dropdown 2</option>
                    </select>
                </div>
            </div>
        </div>
        <div class="mb-4">
            <label for="hs-inline-leading-select-label" class="block text-sm font-medium mb-2 dark:text-white">Phone number</label>
            <div class="relative">
                <input type="text" id="hs-inline-leading-select-label" name="inline-add-on" class="border py-2.5 sm:py-3 px-4 pe-40 block w-full border-border-color rounded-md sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="+1 (000) 000-0000">
                <div class="absolute inset-y-0 end-0 flex items-center ps-px">
                    <label for="hs-inline-leading-select-country" class="sr-only">کشور</label>
                    <select id="hs-inline-leading-select-country" name="hs-inline-leading-select-country" class="block w-full border-transparent rounded-md focus:ring-blue-600 focus:border-blue-600">
                        <option>منوی کشویی</option>
                        <option>Dropdown 1</option>
                        <option>Dropdown 2</option>
                    </select>
                </div>
            </div>
        </div>
    </div>
    `}
            >
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="input-group-left" className="block text-sm font-medium mb-2 text-dark">
                  Group Left
                </label>
                <div className="input-group flex items-center">
                  <span className="border bg-light border-border-color rounded-l-md form-input flex items-center">
                    @
                  </span>{" "}
                  <input
                    id="input-group-left"
                    type="text"
                    className="form-input border bg-white border-border-color border-l-0 rounded-r-md focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder="Username"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="input-group-right" className="block text-sm font-medium mb-2 text-dark">
                  Group Right
                </label>
                <div className="input-group flex items-center">
                  <input
                    id="input-group-right"
                    type="text"
                    className="form-input border bg-white border-border-color border-r-0! rounded-s-md focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder="Recipient's"
                  />{" "}
                  <span className="border bg-light border-border-color rounded-e-lg form-input">@example.com</span>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="url-example" className="block text-sm font-medium mb-2 text-dark">
                  URL Example
                </label>
                <div className="input-group flex items-center">
                  <span className="border bg-light border-border-color border-r-0! rounded-l-md form-input">
                    https://example.com/users/
                  </span>{" "}
                  <input
                    id="url-example"
                    type="text"
                    className="form-input border bg-white border-border-color rounded-r-md focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder=""
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="group-left2" className="block text-sm font-medium mb-2 text-dark">
                  Group Left (ریال)
                </label>
                <div className="input-group flex items-center">
                  <span className="border bg-light border-border-color rounded-l-md form-input flex items-center justify-center">
                    ریال
                  </span>{" "}
                  <AmountInput
                    id="group-left2"
                    className="form-input border bg-white border-border-color border-l-0 rounded-r-md focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder="123"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="group-left-currency" className="block text-sm font-medium mb-2 text-dark">
                  Group Left With Currency (ریال)
                </label>
                <div className="input-group flex items-center">
                  <span className="border bg-light border-border-color rounded-l-md form-input">ریال</span>{" "}
                  <span className="border bg-light border-border-color border-l-0 form-input">0.00</span>{" "}
                  <AmountInput
                    id="group-left-currency"
                    className="form-input border bg-white border-border-color border-l-0 rounded-r-md focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder="123"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="group-with-currency" className="block text-sm font-medium mb-2 text-dark">
                  Group With Currency (ریال)
                </label>
                <div className="input-group flex items-center">
                  <span className="border bg-light border-border-color rounded-l-md form-input">ریال</span>{" "}
                  <AmountInput
                    id="group-with-currency"
                    className="form-input border bg-white border-border-color border-l-0 border-r-0 focus:ring-0 block w-full placeholder:text-gray-400 focus:outline-none focus:border-border-color"
                    placeholder="123"
                  />{" "}
                  <span className="border bg-light border-border-color rounded-r-md form-input">.00</span>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label className="block text-sm font-medium mb-2 text-dark">Group With Checkbox</label>
                <div className="flex rounded-md">
                  <span className="form-input inline-flex items-center min-w-fit rounded-s-md border border-e-0 border-border-color bg-light">
                    <span className="flex">
                      <input
                        type="checkbox"
                        className="border shrink-0 border-border-color rounded-sm text-info focus:ring-0 dark:checked:bg-info dark:checked:border-info"
                        id="hs-input-group-with-checkbox"
                      />{" "}
                      <label htmlFor="hs-input-group-with-checkbox" className="sr-only">
                        Checkbox
                      </label>
                    </span>
                  </span>{" "}
                  <input
                    type="text"
                    name="hs-input-with-add-on-url-checkbox"
                    id="hs-input-with-add-on-url-checkbox"
                    className="form-input border pe-11 block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                    placeholder="Checkbox"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label className="block text-sm font-medium mb-2 text-dark">Group With Radio</label>
                <div className="flex rounded-md">
                  <span className="px-4 inline-flex items-center min-w-fit rounded-s-md border border-e-0 border-border-color bg-light">
                    <span className="flex">
                      <input
                        type="radio"
                        className="border shrink-0 border-border-color rounded-full text-blue-600 focus:ring-blue-500 dark:checked:bg-blue-500 dark:checked:border-blue-500"
                        id="hs-input-group-with-radio"
                      />{" "}
                      <label htmlFor="hs-input-group-with-radio" className="sr-only">
                        Radio
                      </label>
                    </span>
                  </span>{" "}
                  <input
                    type="text"
                    name="hs-input-with-add-on-url-radio"
                    id="hs-input-with-add-on-url-radio"
                    className="form-input border pe-11 block w-full border-border-color rounded-e-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                    placeholder="رادیویی"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label className="block text-sm font-medium mb-2 text-dark">Group With Button</label>
                <div className="flex rounded-md">
                  <button
                    type="button"
                    className="form-input inline-flex rounded-s-md rounded-none justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm"
                  >
                    {" Button "}
                  </button>{" "}
                  <input
                    type="text"
                    id="hs-trailing-button-add-on-multiple-add-ons"
                    name="hs-trailing-button-add-on-multiple-add-ons"
                    className="form-input border block w-full border-border-color border-l-0 rounded-e-lg sm:text-sm focus:z-10 focus:ring-0 focus:ring-primary focus:outline-none focus:border-border-color"
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label className="block text-sm font-medium mb-2 text-dark">Group With Buttons</label>
                <div className="flex rounded-md">
                  <button
                    type="button"
                    className="form-input inline-flex rounded-s-md border-r-0 rounded-none justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm"
                  >
                    {" Button "}
                  </button>{" "}
                  <button
                    type="button"
                    className="form-input inline-flex rounded-none   justify-center items-center gap-2 border border-border-color font-medium bg-white shadow-2xs align-middle hover:bg-gray-50 focus:outline-hidden focus:ring-2   focus:text-white transition-all text-sm"
                  >
                    {" Button "}
                  </button>{" "}
                  <input
                    type="text"
                    id="hs-trailing-button-add-on-multiple-add-ons2"
                    name="hs-trailing-button-add-on-multiple-add-ons2"
                    className="form-input border block w-full border-border-color border-l-0 rounded-e-lg sm:text-sm focus:z-10 focus:ring-0 focus:ring-primary focus:outline-none focus:border-border-color"
                  />
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end col */}
            <PreviewCodeToggle
              title="Checks, Radios and Switches"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-1 gap-6"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
    <div class="preview-content grid grid-cols-1 gap-6">
        <div class="mb-4"> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Default Checkboxes</label>
            <div class="inline-flex gap-6 mb-4">
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="custom-one" checked>
                    <label for="custom-one">Check this custom checkbox</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="custom-two">
                    <label for="custom-two">Check this custom checkbox</label>
                </div> 
            </div> 
        </div>
        <div class="mb-4"> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">Colored Checkboxes</label> 
            <div class="inline-flex gap-6 mb-4">
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="primary" checked>
                    <label for="primary">اصلی</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-warning focus:ring-warning checked:border-warning disabled:opacity-50 disabled:pointer-events-none" id="warning" checked>
                    <label for="warning">هشدار</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-dark focus:ring-dark checked:border-dark disabled:opacity-50 disabled:pointer-events-none" id="dark" checked>
                    <label for="dark">تیره</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-success focus:ring-success checked:border-success disabled:opacity-50 disabled:pointer-events-none" id="success" checked>
                    <label for="success">موفق</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-danger focus:ring-danger checked:border-danger disabled:opacity-50 disabled:pointer-events-none" id="danger" checked>
                    <label for="danger">خطر</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="checkbox" class="border shrink-0 border-border-color rounded-sm text-info focus:ring-info checked:border-info disabled:opacity-50 disabled:pointer-events-none" id="info" checked>
                    <label for="info">اطلاعات</label>
                </div>
            </div> 
        </div>
        <div class="mb-4"> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">رادیویی</label>
            <div class="inline-flex gap-6 mb-4">
                <div class="input-group flex items-center gap-2">
                    <input type="radio" name="custom-radio" class="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="radio-custom-one" checked>
                    <label for="radio-custom-one">Toggle this custom radio</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" name="custom-radio" class="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="radio-custom-two">
                    <label for="radio-custom-two">Or toggle this other custom radio</label>
                </div>     
            </div> 
        </div>
        <div class="mb-4"> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">رادیویی</label>
            <div class="inline-flex gap-6 mb-4">
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none" id="radio-primary" checked>
                    <label for="radio-primary">اصلی</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-warning focus:ring-warning checked:border-warning disabled:opacity-50 disabled:pointer-events-none" id="radio-warning" checked>
                    <label for="radio-warning">هشدار</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-dark focus:ring-dark checked:border-dark disabled:opacity-50 disabled:pointer-events-none" id="radio-dark" checked>
                    <label for="radio-dark">تیره</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-success focus:ring-success checked:border-success disabled:opacity-50 disabled:pointer-events-none" id="radio-success" checked>
                    <label for="radio-success">موفق</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-danger focus:ring-danger checked:border-danger disabled:opacity-50 disabled:pointer-events-none" id="radio-danger" checked>
                    <label for="radio-danger">خطر</label>
                </div>
                <div class="input-group flex items-center gap-2">
                    <input type="radio" class="border shrink-0 border-border-color rounded-full text-info focus:ring-info checked:border-info disabled:opacity-50 disabled:pointer-events-none" id="radio-info" checked>
                    <label for="radio-info">اطلاعات</label>
                </div>
            </div> 
        </div>
        <div class="mb-4"> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">رادیویی</label>
            <div class="inline-flex gap-6 mb-4">
                <div class="flex items-center gap-2">
                    <label for="custom-switch-one" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="custom-switch-one" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="custom-switch-one">Default switch checkbox input</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="custom-switch-two" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="custom-switch-two" class="peer sr-only">
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="custom-switch-two">Default switch checkbox input</label>
                </div> 
            </div> 
        </div>
        <div> 
            <label for="input-label" class="block text-sm font-medium mb-2 text-dark">رادیویی</label>
            <div class="inline-flex gap-6">
                <div class="flex items-center gap-2">
                    <label for="primary-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="primary-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="primary-switch">اصلی</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="warning-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="warning-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-warning dark:peer-checked:bg-warning peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="warning-switch">هشدار</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="dark-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="dark-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-dark dark:peer-checked:bg-dark peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="dark-switch">تیره</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="success-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="success-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-success dark:peer-checked:bg-success peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="success-switch">موفق</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="danger-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="danger-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-danger dark:peer-checked:bg-danger peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="danger-switch">خطر</label>
                </div>
                <div class="flex items-center gap-2">
                    <label for="info-switch" class="relative inline-block w-8 h-5 cursor-pointer">
                        <input type="checkbox" id="info-switch" class="peer sr-only" checked>
                        <span class="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-info dark:peer-checked:bg-info peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
                        <span class="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
                    </label>
                    <label for="info-switch">اطلاعات</label>
                </div> 
            </div> 
        </div>
    </div>
    `}
            >
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">Default Checkboxes</label>
                <div className="inline-flex flex-wrap gap-6 mb-4">
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="custom-one"
                      defaultChecked
                    />{" "}
                    <label htmlFor="custom-one">Check this custom checkbox</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="custom-two"
                    />{" "}
                    <label htmlFor="custom-two">Check this custom checkbox</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">Colored Checkboxes</label>
                <div className="inline-flex flex-wrap gap-6 mb-4">
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="primary"
                      defaultChecked
                    />{" "}
                    <label htmlFor="primary">اصلی</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-warning focus:ring-warning checked:border-warning disabled:opacity-50 disabled:pointer-events-none"
                      id="warning"
                      defaultChecked
                    />{" "}
                    <label htmlFor="warning">هشدار</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-dark focus:ring-dark checked:border-dark disabled:opacity-50 disabled:pointer-events-none"
                      id="dark"
                      defaultChecked
                    />{" "}
                    <label htmlFor="dark">تیره</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-success focus:ring-success checked:border-success disabled:opacity-50 disabled:pointer-events-none"
                      id="success"
                      defaultChecked
                    />{" "}
                    <label htmlFor="success">موفق</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-danger focus:ring-danger checked:border-danger disabled:opacity-50 disabled:pointer-events-none"
                      id="danger"
                      defaultChecked
                    />{" "}
                    <label htmlFor="danger">خطر</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="border shrink-0 border-border-color rounded-sm text-info focus:ring-info checked:border-info disabled:opacity-50 disabled:pointer-events-none"
                      id="info"
                      defaultChecked
                    />{" "}
                    <label htmlFor="info">اطلاعات</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">رادیویی</label>
                <div className="inline-flex flex-wrap gap-6 mb-4">
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      name="custom-radio"
                      className="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-custom-one"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-custom-one">Toggle this custom radio</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      name="custom-radio"
                      className="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-custom-two"
                    />{" "}
                    <label htmlFor="radio-custom-two">Or toggle this other custom radio</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">رادیویی</label>
                <div className="inline-flex flex-wrap gap-6 mb-4">
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-primary focus:ring-primary checked:border-primary disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-primary"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-primary">اصلی</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-warning focus:ring-warning checked:border-warning disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-warning"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-warning">هشدار</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-dark focus:ring-dark checked:border-dark disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-dark"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-dark">تیره</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-success focus:ring-success checked:border-success disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-success"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-success">موفق</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-danger focus:ring-danger checked:border-danger disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-danger"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-danger">خطر</label>
                  </div>
                  <div className="input-group flex items-center gap-2">
                    <input
                      type="radio"
                      className="border shrink-0 border-border-color rounded-full text-info focus:ring-info checked:border-info disabled:opacity-50 disabled:pointer-events-none"
                      id="radio-info"
                      defaultChecked
                    />{" "}
                    <label htmlFor="radio-info">اطلاعات</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">رادیویی</label>
                <div className="inline-flex flex-wrap gap-6 mb-4">
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="custom-switch-one" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="custom-switch-one">Default switch checkbox input</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="custom-switch-two" className="peer sr-only" />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="custom-switch-two">Default switch checkbox input</label>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-dark">رادیویی</label>
                <div className="inline-flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="primary-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary dark:peer-checked:bg-primary peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="primary-switch">اصلی</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="warning-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-warning dark:peer-checked:bg-warning peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="warning-switch">هشدار</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="dark-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-dark dark:peer-checked:bg-dark peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="dark-switch">تیره</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="success-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-success dark:peer-checked:bg-success peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="success-switch">موفق</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="danger-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-danger dark:peer-checked:bg-danger peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="danger-switch">خطر</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="relative inline-block w-8 h-5 cursor-pointer">
                      <input type="checkbox" id="info-switch" className="peer sr-only" defaultChecked />{" "}
                      <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-info dark:peer-checked:bg-info peer-disabled:opacity-50 peer-disabled:pointer-events-none" />{" "}
                      <span className="absolute top-1/2 start-1 -translate-y-1/2 size-3 bg-white dark:bg-dark rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                    </label>{" "}
                    <label htmlFor="info-switch">اطلاعات</label>
                  </div>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end col */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default FormElements;
