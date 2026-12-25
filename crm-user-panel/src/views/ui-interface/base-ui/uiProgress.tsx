import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiProgress = () => {
  return (
    <>
      <Breadcrumb title="پیشرفت" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Basic Progress"
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[0%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[100%]"></div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-0" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-25" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-50" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-75" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-100" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Colored Progress"
              titleAs="h3"
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[10%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-success w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-info w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-dark w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-danger w-[100%]"></div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-10" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-success u-width-25" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-info u-width-50" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-dark u-width-75" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-danger u-width-100" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Striped Progress"
              titleAs="h4"
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-success bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] w-[10%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-dark bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-danger bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-info bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] w-[100%]"></div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-success bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] u-width-10" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-dark bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] u-width-25" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-danger bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] u-width-50" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] u-width-75" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-info bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] u-width-100" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Progress Height"
              titleAs="h5"
              titleClassName=""
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 focus:bg-primary focus:border-primary focus:text-white text-gray-900"
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-1 rounded-lg">
			<div class="rounded-lg h-1 bg-primary w-[10%]"></div>
		</div>
		<div class="bg-border-color w-full h-2 rounded-lg">
			<div class="rounded-lg h-2 bg-primary w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-4 rounded-lg">
			<div class="rounded-lg h-4 bg-primary w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-5 rounded-lg">
			<div class="rounded-lg h-5 bg-primary w-[100%]"></div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-1 rounded-lg">
                <div className="rounded-lg h-1 bg-primary u-width-10" />
              </div>
              <div className="bg-border-color w-full h-2 rounded-lg">
                <div className="rounded-lg h-2 bg-primary u-width-25" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary u-width-50" />
              </div>
              <div className="bg-border-color w-full h-4 rounded-lg">
                <div className="rounded-lg h-4 bg-primary u-width-75" />
              </div>
              <div className="bg-border-color w-full h-5 rounded-lg">
                <div className="rounded-lg h-5 bg-primary u-width-100" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Progress With Labels"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden w-[10%]">10%</div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-success text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden w-[25%]">25%</div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-info text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden w-[50%]">50%</div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-dark text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden w-[75%]">75%</div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-danger text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden w-[100%]">100%</div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden u-width-10">
                  10%
                </div>
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-success text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden u-width-25">
                  25%
                </div>
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-info text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden u-width-50">
                  50%
                </div>
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-dark text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden u-width-75">
                  75%
                </div>
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-danger text-white text-center p-0.5 text-xs leading-none flex flex-col justify-center overflow-hidden u-width-100">
                  100%
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Multiple bars With Sizes"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="flex bg-border-color w-full h-1 rounded-lg">
			<div class="rounded-lg h-1 bg-primary w-[5%]"></div>
			<div class="rounded-lg h-1 bg-success w-[10%]"></div>
			<div class="rounded-lg h-1 bg-dark w-[15%]"></div>
		</div>
		<div class="flex bg-border-color w-full h-2 rounded-lg">
			<div class="rounded-lg h-2 bg-info w-[10%]"></div>
			<div class="rounded-lg h-2 bg-danger w-[15%]"></div>
			<div class="rounded-lg h-2 bg-primary w-[20%]"></div>
		</div>
		<div class="flex bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-dark w-[15%]"></div>
			<div class="rounded-lg h-3 bg-warning w-[20%]"></div>
			<div class="rounded-lg h-3 bg-info w-[25%]"></div>
		</div>
		<div class="flex bg-border-color w-full h-4 rounded-lg">
			<div class="rounded-lg h-4 bg-success w-[20%]"></div>
			<div class="rounded-lg h-4 bg-warning w-[25%]"></div>
			<div class="rounded-lg h-4 bg-dark w-[30%]"></div>
		</div>
		<div class="flex bg-border-color w-full h-5 rounded-lg">
			<div class="rounded-lg h-5 bg-danger w-[25%]"></div>
			<div class="rounded-lg h-5 bg-info w-[30%]"></div>
			<div class="rounded-lg h-5 bg-primary w-[35%]"></div>
		</div>
	</div>
	`}
            >
              <div className="flex bg-border-color w-full h-1 rounded-lg">
                <div className="rounded-lg h-1 bg-primary u-width-5" />
                <div className="rounded-lg h-1 bg-success u-width-10" />
                <div className="rounded-lg h-1 bg-dark u-width-15" />
              </div>
              <div className="flex bg-border-color w-full h-2 rounded-lg">
                <div className="rounded-lg h-2 bg-info u-width-10" />
                <div className="rounded-lg h-2 bg-danger u-width-15" />
                <div className="rounded-lg h-2 bg-primary u-width-20" />
              </div>
              <div className="flex bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-dark u-width-15" />
                <div className="rounded-lg h-3 bg-warning u-width-20" />
                <div className="rounded-lg h-3 bg-info u-width-25" />
              </div>
              <div className="flex bg-border-color w-full h-4 rounded-lg">
                <div className="rounded-lg h-4 bg-success u-width-20" />
                <div className="rounded-lg h-4 bg-warning u-width-25" />
                <div className="rounded-lg h-4 bg-dark u-width-30" />
              </div>
              <div className="flex bg-border-color w-full h-5 rounded-lg">
                <div className="rounded-lg h-5 bg-danger u-width-25" />
                <div className="rounded-lg h-5 bg-info u-width-30" />
                <div className="rounded-lg h-5 bg-primary u-width-35" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Animated Stripped Progress"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg overflow-hidden">
			<div class="striped-progress bg-success w-[10%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg overflow-hidden">
			<div class="striped-progress bg-dark w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg overflow-hidden">
			<div class="striped-progress bg-danger w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg overflow-hidden">
			<div class="striped-progress bg-primary w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg overflow-hidden">
			<div class="striped-progress bg-info w-[100%]"></div>
		</div> 
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg overflow-hidden">
                <div className="striped-progress bg-success u-width-10-2" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg overflow-hidden">
                <div className="striped-progress bg-dark u-width-25-2" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg overflow-hidden">
                <div className="striped-progress bg-danger u-width-50-2" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg overflow-hidden">
                <div className="striped-progress bg-primary u-width-75-2" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg overflow-hidden">
                <div className="striped-progress bg-info u-width-100-2" />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Gradient Progress"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex flex-col gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="preview-content flex flex-col gap-4"> 
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-primary-gradient w-[10%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-suceess-gradient w-[25%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-info-gradient w-[50%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-dark-gradient w-[75%]"></div>
		</div>
		<div class="bg-border-color w-full h-3 rounded-lg">
			<div class="rounded-lg h-3 bg-danger-gradient w-[100%]"></div>
		</div>
	</div>
	`}
            >
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-primary-gradient u-width-10" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-success-gradient u-width-25" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-info-gradient u-width-50" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-dark-gradient u-width-75" />
              </div>
              <div className="bg-border-color w-full h-3 rounded-lg">
                <div className="rounded-lg h-3 bg-danger-gradient u-width-100" />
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

export default UiProgress;
