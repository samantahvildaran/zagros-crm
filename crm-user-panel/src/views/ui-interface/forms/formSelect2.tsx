import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";
import MultiSelect from "../../../components/select/MultiSelect";
import Select, { type SelectOption } from "../../../components/select/Select";
import TagSelect from "../../../components/select/TagSelect";

const toOptions = (values: string[]): SelectOption[] => values.map((value) => ({ value, label: value }));

const CITY_OPTIONS: SelectOption[] = [
  ...toOptions(["Madrid", "Toronto", "Vancouver", "London", "Manchester", "Liverpool", "Paris", "Malaga"]),
  { value: "Washington", label: "Washington", isDisabled: true },
  ...toOptions(["Lyon", "Marseille", "Hamburg", "Munich", "Barcelona", "Berlin", "Montreal", "New York", "Michigan"]),
];
const NUMBER_OPTIONS = toOptions(["Zero", "One", "Two", "Three", "Four", "Five", "Six"]);
const CHOICE_OPTIONS = toOptions(["Choice 1", "Choice 2", "Choice 3", "Choice 4"]);

const FormSelect2 = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">Form Select</h1>
          </div>
          {/* Start Grid */}
          <div className="grid grid-cols-1 gap-6">
            <PreviewCodeToggle
              title="Choices"
              buttonSize="sm"
              contentClassName="grid grid-cols-12 gap-5"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content grid grid-cols-1 lg:grid-cols-2 gap-6">
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">پیش‌فرض</label>
			<select class="form-input block w-full bg-white border-border-color rounded-lg focus:border-primary disabled:opacity-50 disabled:pointer-events-none" id="choices-single-no-sorting" name="choices-single-no-sorting" data-choices data-choices-sorting-false>
				<option value="Madrid">Madrid</option>
				<option value="Toronto">Toronto</option>
				<option value="Vancouver">Vancouver</option>
				<option value="London">London</option>
				<option value="Manchester">Manchester</option>
				<option value="Liverpool">Liverpool</option>
				<option value="Paris">Paris</option>
				<option value="Malaga">Malaga</option>
				<option value="Washington" disabled>Washington</option>
				<option value="Lyon">Lyon</option>
				<option value="Marseille">Marseille</option>
				<option value="Hamburg">Hamburg</option>
				<option value="Munich">Munich</option>
				<option value="Barcelona">Barcelona</option>
				<option value="Berlin">Berlin</option>
				<option value="Montreal">Montreal</option>
				<option value="New York">New York</option>
				<option value="Michigan">Michigan</option>
			</select> 
		</div>  
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Options added</label>
			<select class="form-input block w-full bg-white border-border-color rounded-lg focus:border-primary disabled:opacity-50 disabled:pointer-events-none" id="choices-single-no-search" name="choices-single-no-search" data-choices data-choices-search-false data-choices-removeItem>
				<option value="Zero">Zero</option>
				<option value="One">One</option>
				<option value="Two">Two</option>
				<option value="Three">Three</option>
				<option value="Four">Four</option>
				<option value="Five">Five</option>
				<option value="Six">Six</option>
			</select>
		</div>  
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Multiple Select</label>
			<select class="form-control" id="choices-multiple-default" data-choices name="choices-multiple-default" multiple>
				<option value="Choice 1" selected>Choice 1</option>
				<option value="Choice 2">Choice 2</option>
				<option value="Choice 3">Choice 3</option>
				<option value="Choice 4">Choice 4</option>
			</select>
		</div> 
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">انتخاب چندگانه با امکان حذف</label>
			<select class="form-control" id="choices-multiple-remove-button" data-choices data-choices-removeItem name="choices-multiple-remove-button" multiple>
				<option value="Choice 1" selected>Choice 1</option>
				<option value="Choice 2">Choice 2</option>
				<option value="Choice 3">Choice 3</option>
				<option value="Choice 4">Choice 4</option>
			</select>
		</div>  
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Text Inputs With Remove</label>
			<input class="form-control" id="choices-text-remove-button" data-choices data-choices-limit="3" data-choices-removeItem type="text" value="Task-1">
		</div> 
		<div class="mb-4">
			<label class="block text-sm font-medium mb-2 text-dark">Text Inputs Add </label>
			<input class="form-control" id="choices-text-unique-values" data-choices data-choices-text-unique-true type="text" value="Project-A, Project-B">
		</div>  
	</div>
	`}
            >
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-single-no-sorting" className="block text-sm font-medium mb-2 text-dark">
                  پیش‌فرض
                </label>{" "}
                <Select
                  inputId="choices-single-no-sorting"
                  name="choices-single-no-sorting"
                  options={CITY_OPTIONS}
                  defaultValue="Madrid"
                  isSearchable
                />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-single-no-search" className="block text-sm font-medium mb-2 text-dark">
                  Options added
                </label>{" "}
                <Select
                  inputId="choices-single-no-search"
                  name="choices-single-no-search"
                  options={NUMBER_OPTIONS}
                  defaultValue="Zero"
                  isSearchable={false}
                />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-multiple-default" className="block text-sm font-medium mb-2 text-dark">
                  Multiple Select
                </label>{" "}
                <MultiSelect
                  inputId="choices-multiple-default"
                  name="choices-multiple-default"
                  options={CHOICE_OPTIONS}
                  defaultValue={["Choice 1"]}
                  placeholder=""
                  isClearable={false}
                  removable={false}
                />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-multiple-remove-button" className="block text-sm font-medium mb-2 text-dark">
                  Multiple Select With Remove
                </label>{" "}
                <MultiSelect
                  inputId="choices-multiple-remove-button"
                  name="choices-multiple-remove-button"
                  options={CHOICE_OPTIONS}
                  defaultValue={["Choice 1"]}
                  placeholder=""
                  isClearable={false}
                />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-text-remove-button" className="block text-sm font-medium mb-2 text-dark">
                  Text Inputs With Remove
                </label>{" "}
                <TagSelect inputId="choices-text-remove-button" defaultValue={["Task 1"]} maxTags={3} />
              </div>
              <div className="col-span-12 sm:col-span-6">
                <label htmlFor="choices-text-unique-values" className="block text-sm font-medium mb-2 text-dark">
                  {"Text Inputs Add "}
                </label>{" "}
                <TagSelect
                  inputId="choices-text-unique-values"
                  defaultValue={["Project A", "Project B"]}
                  removable={false}
                />
              </div>
            </PreviewCodeToggle>
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default FormSelect2;
