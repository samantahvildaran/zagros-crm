import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiImages = () => {
  return (
    <>
      <Breadcrumb title="Image" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6 items-baseline">
            <PreviewCodeToggle
              title="Rounded Image"
              cardClassName="md:col-span-6 sm:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<img class="rounded-lg" src="assets/img/card/card-02.jpg" alt="image">
	`}
            >
              <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-02.jpg" alt="img" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Image Thumbnail"
              titleAs="h3"
              cardClassName="md:col-span-6 sm:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<img class="border-2 border-border-color rounded-lg" src="assets/img/card/card-02.jpg" alt="image">
	`}
            >
              <ImageWithBasePath
                className="border-4 border-border-color rounded-lg"
                src="assets/img/card/card-02.jpg"
                alt="img"
              />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Rounded Circle"
              titleAs="h4"
              cardClassName="md:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="flex items-center justify-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex items-center justify-center">
		<img class="rounded-full w-50" src="assets/img/avatar/avatar-01.jpg" alt="image">
	</div>
	`}
            >
              <ImageWithBasePath className="rounded-full w-50" src="assets/img/avatar/avatar-01.jpg" alt="img" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Rounded Bordered"
              titleAs="h5"
              titleClassName=""
              cardClassName="md:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="flex items-center justify-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex items-center justify-center">
		<img class="rounded-full border-2 border-border-color w-50" src="assets/img/avatar/avatar-01.jpg" alt="image">
	</div>
	`}
            >
              <ImageWithBasePath
                className="rounded-full border-4 border-border-color w-50"
                src="assets/img/avatar/avatar-03.jpg"
                alt="img"
              />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Image Left Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<img class="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="image">
	`}
            >
              <ImageWithBasePath className="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="img" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Image Center Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="flex items-center justify-center"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex items-center justify-center">
		<img class="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="image">
	</div>
	`}
            >
              <ImageWithBasePath className="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="img" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Image Right Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 sm:col-span-12 col-span-12"
              contentClassName="flex items-end justify-end"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex items-end justify-end">
		<img class="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="image">
	</div>
	`}
            >
              <ImageWithBasePath className="rounded-lg w-46" src="assets/img/card/card-02.jpg" alt="img" />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Figures"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-1 sm:grid-cols-3 gap-6"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex gap-6">
		<div>
			<img class="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="image">
			<p class="text-start">توضیحی برای تصویر بالا.</p>
		</div>  

		<div>
			<img class="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="image">
			<p class="text-center">توضیحی برای تصویر بالا.</p>
		</div>

		<div>
			<img class="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="image">
			<p class="text-end">توضیحی برای تصویر بالا.</p>
		</div> 
	</div>
	`}
            >
              <div>
                <ImageWithBasePath className="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="img" />
                <p className="text-start">توضیحی برای تصویر بالا.</p>
              </div>
              <div>
                <ImageWithBasePath className="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="img" />
                <p className="text-center">توضیحی برای تصویر بالا.</p>
              </div>
              <div>
                <ImageWithBasePath className="rounded-lg w-auto mb-2" src="assets/img/card/card-02.jpg" alt="img" />
                <p className="text-end">توضیحی برای تصویر بالا.</p>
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

export default UiImages;
