import { image_path } from "../../../environment";
import { useGLightbox } from "../../../hooks/useGLightbox";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiLightbox = () => {
  useGLightbox(".image-popup");
  useGLightbox(".image-popup-desc");

  return (
    <>
      <Breadcrumb title="لایت‌باکس" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Single Image Lightbox"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-1 sm:grid-cols-3 gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="flex gap-4"> 
        <a href="assets/img/card/card-01.jpg" class="image-popup">
            <img src="assets/img/card/card-01.jpg" alt="image" class="h-full">
        </a>
        <a href="assets/img/card/card-02.jpg" class="image-popup">
            <img src="assets/img/card/card-02.jpg" alt="image" class="h-full">
        </a>
        <a href="assets/img/card/card-03.jpg" class="image-popup">
            <img src="assets/img/card/card-03.jpg" alt="image" class="h-full">
        </a>
    </div> 
    `}
            >
              <a href={`${image_path}assets/img/card/card-01.jpg`} className="image-popup">
                <ImageWithBasePath src="assets/img/card/card-01.jpg" alt="img" className="h-full rounded-md" />
              </a>{" "}
              <a href={`${image_path}assets/img/card/card-02.jpg`} className="image-popup">
                <ImageWithBasePath src="assets/img/card/card-02.jpg" alt="img" className="h-full rounded-md" />
              </a>{" "}
              <a href={`${image_path}assets/img/card/card-03.jpg`} className="image-popup">
                <ImageWithBasePath src="assets/img/card/card-03.jpg" alt="img" className="h-full rounded-md" />
              </a>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Image with Description"
              titleAs="h3"
              cardClassName="col-span-12"
              contentClassName="grid grid-cols-1 sm:grid-cols-3 gap-4"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="flex gap-4"> 
        <a href="assets/img/card/card-04.jpg" class="image-popup-desc" data-title="Title 01" data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit">
            <img src="assets/img/card/card-04.jpg" class="img-fluid" alt="work-thumbnail">
        </a>
        <a href="assets/img/card/card-05.jpg" class="image-popup-desc" data-title="Title 01" data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit">
            <img src="assets/img/card/card-05.jpg" class="img-fluid" alt="work-thumbnail">
        </a>
        <a href="assets/img/card/card-06.jpg" class="image-popup-desc" data-title="Title 01" data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit">
            <img src="assets/img/card/card-06.jpg" class="img-fluid" alt="work-thumbnail">
        </a>
    </div>  
    `}
            >
              <a
                href={`${image_path}assets/img/card/card-04.jpg`}
                className="image-popup-desc"
                data-title="Title 01"
                data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit"
              >
                <ImageWithBasePath
                  src="assets/img/card/card-04.jpg"
                  className="img-fluid rounded-md"
                  alt="work-thumbnail"
                />
              </a>{" "}
              <a
                href={`${image_path}assets/img/card/card-05.jpg`}
                className="image-popup-desc"
                data-title="Title 02"
                data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit"
              >
                <ImageWithBasePath
                  src="assets/img/card/card-05.jpg"
                  className="img-fluid rounded-md"
                  alt="work-thumbnail"
                />
              </a>{" "}
              <a
                href={`${image_path}assets/img/card/card-06.jpg`}
                className="image-popup-desc"
                data-title="Title 03"
                data-description="Lorem ipsum dolor sit amet, consectetuer adipiscing elit"
              >
                <ImageWithBasePath
                  src="assets/img/card/card-06.jpg"
                  className="img-fluid rounded-md"
                  alt="work-thumbnail"
                />
              </a>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiLightbox;
