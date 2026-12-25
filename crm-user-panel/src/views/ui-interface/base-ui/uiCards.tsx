import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const CODE_CLASS = "language-html block w-full max-h-[450px] mb-[-42px] mt-[-30px] overflow-auto p-4 pr-16";

const UiCards = () => {
  return (
    <>
      <Breadcrumb title="کارت‌ها" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="With Subtitle"
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4">
                    <h5 class="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
            </div>
            `}
            >
              <div className="mb-4">
                <h3 className="text-gray-900 text-lg font-bold mb-1">Card Title</h3>
                <p>زیرعنوان کارت</p>
              </div>
              <div className="mb-4">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              </div>
              <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="With Button"
              titleAs="h4"
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4">
                    <h5>Card Title</h5>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-02.jpg" alt="card">
                </div> 
                <p class="mb-4">Lush green terraces cascade along misty hills</p> 
                <a href="#" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer inline-flex bg-light border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark">
                    <i class="icon icon-shopping-bag"></i>
                    Add to cart
                </a>
            </div>
            `}
            >
              <div className="mb-4">
                <h5>Card Title</h5>
              </div>
              <div className="mb-4">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-02.jpg" alt="card" />
              </div>
              <p className="mb-4">{"Lush green terraces cascade along misty hills "}</p>
              <Link
                to="#"
                className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer inline-flex bg-light border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark"
              >
                <i className="icon icon-shopping-bag" />
                Add to cart
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="With Links"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4">
                    <h5>Card Title</h5>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-03.jpg" alt="card">
                </div> 
                <p class="mb-4">Lush green terraces cascade along misty hills</p> 
                <a href="#" class="inline-flex text-info underline text-center hover:bg-light-900 hover:text-dark">
                    مشاهده بیشتر
                </a>
            </div>
            `}
            >
              <div className="mb-4">
                <h5>Card Title</h5>
              </div>
              <div className="mb-4">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-03.jpg" alt="card" />
              </div>
              <p className="mb-4">{"Lush green terraces cascade along misty hills "}</p>
              <Link to="#" className="inline-fle text-info underline text-center hover:text-primary">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Horizontal Right Align Content"
              titleAs="h5"
              titleClassName=""
              headerClassName="pb-5 mb-5 flex items-center justify-between flex-wrap border-b gap-3 border-border-color"
              cardClassName="xl:col-span-6 col-span-12"
              code={`
            <div class="p-5 border border-border-color rounded-lg md:flex block gap-4">
                <div class="md:max-w-[180px]">
                    <img class="size-full rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <div>
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">زیرعنوان کارت</p>
                    <p class="mb-4">Lush green terraces cascade along misty hills</p>
                    <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>
            </div>
            `}
            >
              <div className="p-5 border border-border-color rounded-lg md:flex block gap-4">
                <div className="md:max-w-[180px]">
                  <ImageWithBasePath className="size-full rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
                </div>
                <div>
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">زیرعنوان کارت</p>
                  <p className="mb-4">Lush green terraces cascade along misty hills</p>
                  <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Horizontal Left Align Content"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 col-span-12"
              code={`
            <div class="p-5 border border-border-color rounded-lg md:flex block md:justify-between gap-4">
                <div>
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">زیرعنوان کارت</p>
                    <p class="mb-4">Lush green terraces cascade along misty hills</p>
                    <p>۲ روز پیش به‌روزرسانی شد</p>
                </div> 
                <div class="md:max-w-[180px]">
                    <img class="size-full rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div>
            </div>
            `}
            >
              <div className="p-5 border border-border-color rounded-lg md:flex block md:justify-between gap-4">
                <div>
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">زیرعنوان کارت</p>
                  <p className="mb-4">Lush green terraces cascade along misty hills</p>
                  <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>
                <div className="md:max-w-[180px]">
                  <ImageWithBasePath className="size-full rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Left Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4">
                    <h5 class="mb-1">Card Title</h5>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <p>Lush green terraces cascade along misty hills</p>
            </div>
            `}
            >
              <div className="mb-4">
                <h5 className="mb-1">Card Title</h5>
              </div>
              <div className="mb-4">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              </div>
              <p>{"Lush green terraces cascade along misty hills "}</p>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Centre Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4 text-center">
                    <h5>Card Title</h5>
                </div> 
                <div class="mb-4 flex justify-center items-center">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <p class="text-center">Lush green terraces cascade along misty hills</p>
            </div>
            `}
            >
              <div className="mb-4 text-center">
                <h5>Card Title</h5>
              </div>
              <div className="mb-4 flex justify-center items-center">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              </div>
              <p className="text-center">{"Lush green terraces cascade along misty hills "}</p>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Right Align"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color rounded-lg"
              code={`
            <div class="p-5 border border-border-color rounded-lg">
                <div class="mb-4 text-end">
                    <h5>Card Title</h5>
                </div> 
                <div class="mb-4 flex justify-end items-end">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <p class="text-end">Lush green terraces cascade along misty hills</p>
            </div>
            `}
            >
              <div className="mb-4 text-end">
                <h5>Card Title</h5>
              </div>
              <div className="mb-4 flex justify-end items-end">
                <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              </div>
              <p className="text-end">{"Lush green terraces cascade along misty hills "}</p>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Horizontal Right Align Content"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 col-span-12"
              code={`
            <div class="border border-border-color rounded-lg md:flex block gap-4 overflow-hidden">
                <div class="md:max-w-[180px]">
                    <img class="size-full" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                <div class="p-5">
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">زیرعنوان کارت</p>
                    <p class="mb-4">Lush green terraces cascade along misty hills</p>
                    <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>	
            </div>
            `}
            >
              <div className="border border-border-color rounded-lg md:flex block gap-4 overflow-hidden">
                <div className="md:max-w-[180px]">
                  <ImageWithBasePath className="size-full" src="assets/img/card/card-01.jpg" alt="card" />
                </div>
                <div className="p-5">
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">زیرعنوان کارت</p>
                  <p className="mb-4">Lush green terraces cascade along misty hills</p>
                  <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Horizontal Left Align Content"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 col-span-12"
              code={`
            <div class="border border-border-color rounded-lg md:flex block md:justify-between gap-4 overflow-hidden">
                <div class="p-5">
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">زیرعنوان کارت</p>
                    <p class="mb-4">Lush green terraces cascade along misty hills</p>
                    <p>۲ روز پیش به‌روزرسانی شد</p>
                </div> 
                <div class="md:max-w-[180px]">
                    <img class="size-full" src="assets/img/card/card-01.jpg" alt="card">
                </div>
            </div>
            `}
            >
              <div className="border border-border-color rounded-lg md:flex block md:justify-between gap-4 overflow-hidden">
                <div className="p-5">
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">زیرعنوان کارت</p>
                  <p className="mb-4">Lush green terraces cascade along misty hills</p>
                  <p>۲ روز پیش به‌روزرسانی شد</p>
                </div>
                <div className="md:max-w-[180px]">
                  <ImageWithBasePath className="size-full" src="assets/img/card/card-01.jpg" alt="card" />
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="With Header"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="border border-border-color rounded-lg overflow-hidden">
                <div class="px-5 py-4 bg-light border-b border-border-color">
                    <h5>Card Title</h5>
                </div> 
                <div class="p-5">
                    <p>Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the land and create a calm and quite place.</p>
                </div>
            </div>
            `}
            >
              <div className="px-5 py-4 bg-light border-b border-border-color">
                <h5>Card Title</h5>
              </div>
              <div className="p-5">
                <p>
                  Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the
                  land and create a calm and quite place.
                </p>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="With Footer"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="border border-border-color rounded-lg overflow-hidden">
                <div class="p-5">
                    <p>Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the land and create a calm and quite place.</p>
                </div> 
                <div class="px-5 py-4 bg-light border-t border-border-color">
                    <h5>Card Title</h5>
                </div>
            </div>
            `}
            >
              <div className="p-5">
                <p>
                  Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the
                  land and create a calm and quite place.
                </p>
              </div>
              <div className="px-5 py-4 bg-light border-t border-border-color">
                <h5>Card Title</h5>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Header & Footer"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="border border-border-color rounded-lg overflow-hidden">
                <div class="px-5 py-4 bg-light border-b border-border-color">
                    <h5>Card Title</h5>
                </div> 
                <div class="p-5">
                    <p>Lush green terraces cascade along misty hills.</p>
                </div> 
                <div class="px-5 py-4 bg-light border-t border-border-color">
                    <h5>Card Title</h5>
                </div>
            </div>
            `}
            >
              <div className="px-5 py-4 bg-light border-b border-border-color">
                <h5>Card Title</h5>
              </div>
              <div className="p-5">
                <p>{"Lush green terraces cascade along misty hills. "}</p>
              </div>
              <div className="px-5 py-4 bg-light border-t border-border-color">
                <h5>Card Title</h5>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Primary Color"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 bg-primary border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="p-5 bg-primary border border-border-color rounded-lg overflow-hidden">
                <p class="mb-4 text-white">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-white">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4 text-white">
                Lush green terraces cascade along misty hills, creating a peaceful Place.
              </p>
              <Link className="underline text-white" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Light Color"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 bg-light border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="p-5 bg-light border border-border-color rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-dark">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <Link className="underline text-dark hover:text-primary" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Dark Color"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 bg-dark border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="p-5 bg-dark border border-border-color rounded-lg overflow-hidden">
                <p class="mb-4 text-white">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-white">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4 text-white ">
                Lush green terraces cascade along misty hills, creating a peaceful Place.
              </p>
              <Link className="underline text-white hover:text-primary" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 bg-light border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="p-5 bg-light border border-border-color rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-dark">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <Link className="underline text-dark hover:text-primary" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Dotted Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-dashed border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-dashed border-border-color rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-dark">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <Link className="underline text-dark hover:text-primary" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Color Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-primary rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-primary rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <a href="#" class="underline text-dark">مشاهده بیشتر</a>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <Link className="underline text-dark hover:text-primary" to="#">
                مشاهده بیشتر
              </Link>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Left Border"
              titleAs="h5"
              titleClassName=""
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 dark:bg-gray-100 focus:bg-primary focus:border-primary focus:text-white text-gray-900 dark:text-dark dark:focus:text-dark dark:hover:text-dark!"
              cardClassName="xl:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color border-s-3 border-s-primary rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-border-color border-s-3 border-s-primary rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <button type="button" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark">
                    <i class="icon icon-shopping-bag"></i> Add to cart
                </button>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <button
                type="button"
                className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark  hover:bg-primary hover:text-white"
              >
                <i className="icon icon-shopping-bag" />
                Add to cart
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Right Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color border-e-3 border-e-primary rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-border-color border-e-3 border-e-primary rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                <button type="button" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark">
                    <i class="icon icon-shopping-bag"></i> Add to cart
                </button>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <button
                type="button"
                className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark  hover:bg-primary hover:text-white"
              >
                <i className="icon icon-shopping-bag" />
                Add to cart
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Bottom Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color border-b-3 border-b-primary rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-border-color border-b-3 border-b-primary rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <button type="button" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark">
                    <i class="icon icon-shopping-bag"></i> Add to cart
                </button>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <button
                type="button"
                className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark  hover:bg-primary hover:text-white"
              >
                <i className="icon icon-shopping-bag" />
                Add to cart
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Top Border"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-6 sm:col-span-6 col-span-12"
              contentClassName="p-5 border border-border-color border-t-3 border-t-primary rounded-lg overflow-hidden"
              code={`
            <div class="p-5 border border-border-color border-t-3 border-t-primary rounded-lg overflow-hidden">
                <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p> 
                <button type="button" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark">
                    <i class="icon icon-shopping-bag"></i> Add to cart
                </button>
            </div>
            `}
            >
              <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
              <button
                type="button"
                className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-white border border-border-color text-dark  hover:bg-primary-hover hover:text-white dark:text-dark dark:focus:text-dark dark:hover:text-dark!"
              >
                <i className="icon icon-shopping-bag" />
                Add to cart
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Glassmorphism"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="rounded-lg relative overflow-hidden"
              code={`
            <div class="rounded-lg relative overflow-hidden">
                <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card"> 
                <div class="absolute bottom-0 px-5 py-4 w-full backdrop-blur-[10px]">
                    <p class="text-white">Lush green terraces cascade along misty hills, creating a peaceful place</p>
                </div>
            </div>
            `}
            >
              <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              <div className="absolute bottom-0 px-5 py-4 w-full backdrop-blur-[10px]">
                <p className="text-white">Lush green terraces cascade along misty hills, creating a peaceful place</p>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="تب‌ها"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="border border-border-color rounded-lg overflow-hidden"
              code={`
            <div class="border border-border-color rounded-lg overflow-hidden">
                <div class="flex items-center gap-2 px-5 py-4 bg-light border-b border-border-color">
                    <a href="#" class="text-primary font-medium">فعال</a>
                    <a href="#" class="text-dark font-medium">پیوند</a>
                    <a href="#" class="font-medium">Disabled</a>
                </div> 
                <div class="p-5">
                    <p class="text-dark font-semibold mb-1">Card Title</p>
                    <p class="text-[13px]">Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the land and create a calm and quite place.</p>
                </div>
            </div>
            `}
            >
              <div className="flex items-center gap-2 px-5 py-4 bg-light border-b border-border-color">
                <Link className="text-primary font-medium" to="#">
                  فعال
                </Link>{" "}
                <Link className="text-dark font-medium" to="#">
                  پیوند
                </Link>{" "}
                <Link className="font-medium" to="#">
                  Disabled
                </Link>
              </div>
              <div className="p-5">
                <p className="text-dark font-semibold mb-1">Card Title</p>
                <p className="text-[13px]">
                  Lush green terraces cascade along misty hills, forming gentle layers that follow the curves of the
                  land and create a calm and quite place.
                </p>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Image Overlay"
              titleAs="h5"
              titleClassName=""
              cardClassName="xl:col-span-4 sm:col-span-6 col-span-12"
              contentClassName="rounded-lg relative"
              code={`
            <div class="rounded-lg relative">
                <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card"> 
                <div class="absolute bottom-0 px-5 py-4 w-full">
                    <p class="text-white">Lush green terraces cascade along misty hills, creating a peaceful place</p>
                </div>
            </div>
            `}
            >
              <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
              <div className="absolute bottom-0 px-5 py-4 w-full">
                <p className="text-white">Lush green terraces cascade along misty hills, creating a peaceful place</p>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Card Group with Image"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              code={`
            <div class="md:flex items-center block"> 
                <div class="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                <div class="mb-4">
                    <h5 class="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                    <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div> 
                <div class="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                <div class="mb-4">
                    <h5 class="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                    <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div> 
                <div class="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                <div class="mb-4">
                    <h5 class="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                </div> 
                <div class="mb-4">
                    <img class="rounded-lg" src="assets/img/card/card-01.jpg" alt="card">
                </div> 
                    <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div>  
            </div>
            `}
            >
              <div className="md:flex items-center block">
                <div className="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                  <div className="mb-4">
                    <h5 className="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                  </div>
                  <div className="mb-4">
                    <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
                  </div>
                  <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div>
                <div className="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                  <div className="mb-4">
                    <h5 className="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                  </div>
                  <div className="mb-4">
                    <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
                  </div>
                  <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div>
                <div className="p-5 border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none">
                  <div className="mb-4">
                    <h5 className="mb-1">Card Title</h5>
                    <p>زیرعنوان کارت</p>
                  </div>
                  <div className="mb-4">
                    <ImageWithBasePath className="rounded-lg" src="assets/img/card/card-01.jpg" alt="card" />
                  </div>
                  <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Card Group without Image"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              code={`
            <div class="md:flex items-center block"> 
                <div class="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                    <a href="#" class="underline text-info">مشاهده بیشتر</a>
                </div> 
                <div class="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                    <a href="#" class="underline text-info">مشاهده بیشتر</a>
                </div> 
                <div class="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                    <h5 class="mb-1">Card Title</h5>
                    <p class="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                    <a href="#" class="underline text-info">مشاهده بیشتر</a>
                </div> 
            </div>
            `}
            >
              <div className="md:flex items-center block">
                <div className="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                  <Link className="underline text-info hover:text-primary" to="#">
                    مشاهده بیشتر
                  </Link>
                </div>
                <div className="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                  <Link className="underline text-info hover:text-primary" to="#">
                    مشاهده بیشتر
                  </Link>
                </div>
                <div className="p-5 bg-white border border-border-color first:rounded-s-lg last:rounded-e-lg rounded-none overflow-hidden">
                  <h5 className="mb-1">Card Title</h5>
                  <p className="mb-4">Lush green terraces cascade along misty hills, creating a peaceful Place.</p>
                  <Link className="underline text-info hover:text-primary" to="#">
                    مشاهده بیشتر
                  </Link>
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Streched Link"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              code={`
            <div class="md:flex block gap-6">
                <div class="border border-border-color rounded-lg overflow-hidden">
                    <img src="assets/img/card/card-01.jpg" alt="card">
                    <div class="p-5">
                        <h5 class="mb-1">Card Title</h5>
                        <p> Lush green terraces cascade along misty hills, creating a peaceful place landscape </p>
                    </div>	
                </div>
                <div class="border border-border-color rounded-lg overflow-hidden">
                    <img src="assets/img/card/card-01.jpg" alt="card">
                    <div class="p-5">
                        <p class="mb-2.5">Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                        <button type="button" class="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-light font-semibold border border-border-color text-dark text-center hover:bg-light-900 hover:text-dark" > Go Somewhere <i class="icon icon-chevron-right"></i> </button>
                    </div>
                </div>
                <div class="border border-border-color rounded-lg overflow-hidden">
                    <img src="assets/img/card/card-01.jpg" alt="card">
                    <div class="p-5">
                        <p class="mb-2.5"> Lush green terraces cascade along misty hills, creating a peaceful place landscape </p>
                        <a href="#" class="underline text-info">مشاهده بیشتر</a>
                    </div>
                </div>
            </div>
            `}
            >
              <div className="md:flex block gap-6">
                <div className="preview-content border border-border-color rounded-lg overflow-hidden">
                  <ImageWithBasePath src="assets/img/card/card-01.jpg" alt="card" />
                  <div className="p-5">
                    <h5 className="mb-1">Card Title</h5>
                    <p>Lush green terraces cascade along misty hills, creating a peaceful place landscape</p>
                  </div>
                </div>
                <div className="preview-content border border-border-color rounded-lg overflow-hidden">
                  <ImageWithBasePath src="assets/img/card/card-01.jpg" alt="card" />
                  <div className="p-5">
                    <p className="mb-2.5">
                      Lush green terraces cascade along misty hills, creating a peaceful place landscape
                    </p>
                    <button
                      type="button"
                      className="btn-sm flex items-center justify-center gap-1.5 cursor-pointer bg-light font-semibold border border-border-color text-dark text-center hover:bg-primary-hover hover:text-white dark:hover:text-dark!"
                    >
                      {"Go Somewhere "}
                      <i className="icon icon-chevron-right" />
                    </button>
                  </div>
                </div>
                <div className="preview-content border border-border-color rounded-lg overflow-hidden">
                  <ImageWithBasePath src="assets/img/card/card-01.jpg" alt="card" />
                  <div className="p-5">
                    <p className="mb-2.5">
                      Lush green terraces cascade along misty hills, creating a peaceful place landscape
                    </p>
                    <Link className="underline text-info hover:text-primary" to="#">
                      مشاهده بیشتر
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

export default UiCards;
