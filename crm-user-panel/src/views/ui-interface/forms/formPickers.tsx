import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const TIME_OPTIONS = { enableTime: true, noCalendar: true, dateFormat: "H:i" };

const FormPickers = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">Form Pickers</h1>
          </div>
          {/* Start Grid */}
          <div className="grid grid-cols-1">
            <PreviewCodeToggle
              title="Flatpickr - Datepicker"
              buttonSize="sm"
              cardClassName="mb-6"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
	<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
		<div>
			<label class="block text-sm font-medium mb-2 text-dark">Single Select</label>
			<select class="select2 form-input border block w-full bg-white border-border-color rounded-md focus:border-primary disabled:opacity-50 disabled:pointer-events-none">
				<option>انتخاب</option>
				<optgroup label="Alaskan/Hawaiian Time Zone">
					<option value="AK">Alaska</option>
					<option value="HI">Hawaii</option>
				</optgroup>
				<optgroup label="Pacific Time Zone">
					<option value="CA">California</option>
					<option value="NV">Nevada</option>
					<option value="OR">Oregon</option> 
				</optgroup>
				<optgroup label="Mountain Time Zone">
					<option value="AZ">Arizona</option>
					<option value="CO">Colorado</option>
					<option value="ID">Idaho</option> 
				</optgroup> 
			</select> 
		</div> 
		<div>
			<label class="block text-sm font-medium mb-2 text-dark">Custom select with tags</label>
			<select class="select2 select2-multiple form-input border block w-full bg-white border-border-color rounded-md focus:border-primary disabled:opacity-50 disabled:pointer-events-none" multiple="multiple" data-placeholder="Choose ...">
				<optgroup label="Alaskan/Hawaiian Time Zone">
					<option value="AK">Alaska</option>
					<option value="HI">Hawaii</option>
				</optgroup>
				<optgroup label="Pacific Time Zone">
					<option value="CA">California</option>
					<option value="NV">Nevada</option> 
				</optgroup>
				<optgroup label="Mountain Time Zone">
					<option value="AZ">Arizona</option>
					<option value="CO">Colorado</option>
					<option value="ID">Idaho</option>
					<option value="MT">Montana</option> 
				</optgroup>
				<optgroup label="Central Time Zone">
					<option value="AL">Alabama</option>
					<option value="AR">Arkansas</option>
					<option value="IL">Illinois</option>
					<option value="IA">Iowa</option> 
				</optgroup>
				<optgroup label="Eastern Time Zone">
					<option value="CT">Connecticut</option>
					<option value="DE">Delaware</option>
					<option value="FL">Florida</option>
					<option value="GA">Georgia</option>
					<option value="IN">Indiana</option>
					<option value="ME">Maine</option> 
				</optgroup>
			</select> 
		</div>  
	</div>
	`}
            >
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="basic" className="block text-sm font-medium mb-2 text-dark">
                  Basic
                </label>{" "}
                <FlatpickrInput
                  id="basic"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d M, Y" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="date-time" className="block text-sm font-medium mb-2 text-dark">
                  DateTime
                </label>{" "}
                <FlatpickrInput
                  id="date-time"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d.m.y H:i", enableTime: true }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="human-friendly-dates" className="block text-sm font-medium mb-2 text-dark">
                  Human-Friendly Dates
                </label>{" "}
                <FlatpickrInput
                  id="human-friendly-dates"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "F j, Y" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="min-date" className="block text-sm font-medium mb-2 text-dark">
                  MinDate and MaxDate
                </label>{" "}
                <FlatpickrInput
                  id="min-date"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d M, Y", minDate: "25 12, 2026", maxDate: "29 12,2026" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="default-date" className="block text-sm font-medium mb-2 text-dark">
                  Default Date
                </label>{" "}
                <FlatpickrInput
                  id="default-date"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:border-primary disabled:opacity-50 disabled:pointer-events-none"
                  options={{ dateFormat: "d M, Y" }}
                  defaultValue={"today"}
                  placeholder="انتخاب تاریخ"
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="multiple-dates" className="block text-sm font-medium mb-2 text-dark">
                  Selecting Multiple Dates
                </label>{" "}
                <FlatpickrInput
                  id="multiple-dates"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d M, Y", mode: "multiple" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="range" className="block text-sm font-medium mb-2 text-dark">
                  Range
                </label>{" "}
                <FlatpickrInput
                  id="range"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d M, Y", mode: "range" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="inline" className="block text-sm font-medium mb-2 text-dark">
                  Inline
                </label>{" "}
                <FlatpickrInput
                  id="inline"
                  className="hidden"
                  options={{ dateFormat: "d M, Y", inline: true }}
                  defaultValue={"today"}
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="week-numbers" className="block text-sm font-medium mb-2 text-dark">
                  Week Numbers
                </label>{" "}
                <FlatpickrInput
                  id="week-numbers"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ dateFormat: "d M, Y", weekNumbers: true }}
                  placeholder=""
                />
              </div>
            </PreviewCodeToggle>
            {/* end col */}
            <PreviewCodeToggle
              title="Flatpickr - Timepicker"
              titleAs="h3"
              buttonSize="sm"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[350px]"
              code={`
	<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Timepicker</label>
			<input type="text" class="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color" data-provider="timepickr" data-time-basic="true" placeholder="">
		</div>
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">24-hour Time Picker</label>
			<input type="text" class="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color" data-provider="timepickr" data-time-hrs="true" placeholder="">
		</div>
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Time Picker w/ Limits</label>
			<input type="text" class="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color" data-provider="timepickr" data-min-time="Min.Time" data-max-time="Max.Time" placeholder="">
		</div>
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Preloading Time</label>
			<input type="text" class="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color" data-provider="timepickr" data-default-time="16:45" placeholder="">
		</div>
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Inline</label>
			<input type="text" class="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color" data-provider="timepickr" data-time-inline="11:42" placeholder="12 : 00 PM">
		</div> 
	</div>
	`}
            >
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="timepicker" className="block text-sm font-medium mb-2 text-dark">
                  Timepicker
                </label>{" "}
                <FlatpickrInput
                  id="timepicker"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={TIME_OPTIONS}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="time-picker-24-hour" className="block text-sm font-medium mb-2 text-dark">
                  24-hour Time Picker
                </label>{" "}
                <FlatpickrInput
                  id="time-picker-24-hour"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ ...TIME_OPTIONS, time_24hr: true }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="time-picker-w-limits" className="block text-sm font-medium mb-2 text-dark">
                  Time Picker w/ Limits
                </label>{" "}
                <FlatpickrInput
                  id="time-picker-w-limits"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ ...TIME_OPTIONS, minTime: "13:00", maxTime: "16:00" }}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="preloading-time" className="block text-sm font-medium mb-2 text-dark">
                  Preloading Time
                </label>{" "}
                <FlatpickrInput
                  id="preloading-time"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={TIME_OPTIONS}
                  defaultValue={"16:45"}
                  placeholder=""
                />
              </div>
              <div className="md:col-span-6 xl:col-span-4 col-span-12">
                <label htmlFor="inline2" className="block text-sm font-medium mb-2 text-dark">
                  Inline
                </label>{" "}
                <FlatpickrInput
                  id="inline2"
                  className="form-input border block w-full bg-light border-border-color rounded-md focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-border-color"
                  options={{ ...TIME_OPTIONS, inline: true }}
                  defaultValue={"11:42"}
                  placeholder="12 : 00 PM"
                />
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

export default FormPickers;
