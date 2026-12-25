import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiGrid = () => {
  return (
    <>
      <Breadcrumb title="شبکه" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 gap-6 items-baseline">
            <PreviewCodeToggle
              title="Grid Example"
              contentClassName="grid grid-cols-1 md:grid-cols-12 gap-6"
              codeMaxHeightClassName="max-h-[250px]"
              code={` 
	<div class="grid w-full grid-cols-12 gap-6">
		<div class="col-span-6 p-3 text-white bg-primary rounded-lg dark:text-title-dark mb-4">1 of 2</div>
		<div class="col-span-6 p-3 text-white bg-primary rounded-lg dark:text-title-dark mb-4">2 of 2</div>
		<div class="col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark mb-4">1 of 3</div>
		<div class="col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark mb-4">2 of 3</div>
		<div class="col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark mb-4">3 of 3</div>
	</div>
	`}
            >
              <div className="md:col-span-6 p-3 text-white bg-primary rounded-lg dark:text-title-dark">1 of 2</div>
              <div className="md:col-span-6 p-3 text-white bg-primary rounded-lg dark:text-title-dark">2 of 2</div>
              <div className="md:col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark">1 of 3</div>
              <div className="md:col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark">2 of 3</div>
              <div className="md:col-span-4 p-3 text-white bg-primary rounded-lg dark:text-title-dark">3 of 3</div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Grid Example 2"
              titleAs="h3"
              contentClassName="grid grid-cols-1 md:grid-cols-12 gap-6"
              code={` 
	<div class="grid md:grid-cols-12 gap-6">
		<div class="col-span-1 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-1</span></div>
		<div class="col-span-2 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-2</span></div>
		<div class="col-span-2 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-2</span></div>
		<div class="col-span-3 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-3</span></div>
		<div class="col-span-4 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-4</span></div>
		<div class="col-span-5 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-5</span></div>
		<div class="col-span-7 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-7</span></div>
		<div class="col-span-6 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-6</span></div>
		<div class="col-span-6 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-6</span></div>
		<div class="col-span-8 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-8</span></div>
		<div class="col-span-4 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-4</span></div>
		<div class="col-span-9 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-9</span></div> 
		<div class="col-span-10 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-10</span></div>
		<div class="col-span-2 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-2</span></div>
		<div class="col-span-12 text-center bg-primary text-white p-2 rounded-lg"><span>col-span-12</span></div>
	</div>
	`}
            >
              <div className="md:col-span-1 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-1</span>
              </div>
              <div className="md:col-span-2 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-2</span>
              </div>
              <div className="md:col-span-2 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-2</span>
              </div>
              <div className="md:col-span-3 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-3</span>
              </div>
              <div className="md:col-span-4 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-4</span>
              </div>
              <div className="md:col-span-5 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-5</span>
              </div>
              <div className="md:col-span-7 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-7</span>
              </div>
              <div className="md:col-span-6 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-6</span>
              </div>
              <div className="md:col-span-6 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-6</span>
              </div>
              <div className="md:col-span-8 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-8</span>
              </div>
              <div className="md:col-span-4 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-4</span>
              </div>
              <div className="md:col-span-9 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-9</span>
              </div>
              <div className="md:col-span-10 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-10</span>
              </div>
              <div className="md:col-span-2 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-2</span>
              </div>
              <div className="md:col-span-12 text-center bg-primary text-white p-2 rounded-lg">
                <span>col-span-12</span>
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

export default UiGrid;
