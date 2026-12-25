import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const CODE_CLASS = "language-html block w-full max-h-[450px] mb-[-21px] mt-[-10px]! overflow-auto p-4 pr-16";

const UiBadges = () => {
  return (
    <>
      <Breadcrumb title="Badge" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-6">
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge"
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-md text-xs font-medium bg-primary text-white">اصلی</span>
		<span class="badge rounded-md text-xs font-medium bg-dark text-white">تیره</span> 
		<span class="badge rounded-md text-xs font-medium bg-success text-white">موفق</span>
		<span class="badge rounded-md text-xs font-medium bg-warning text-white">هشدار</span>
		<span class="badge rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>
		<span class="badge rounded-md text-xs font-medium bg-danger text-white">خطا</span>
	</div>
	`}
            >
              <span className="badge rounded-md text-xs font-medium bg-primary text-white">اصلی</span>{" "}
              <span className="badge rounded-md text-xs font-medium bg-dark text-white">تیره</span>{" "}
              <span className="badge rounded-md text-xs font-medium bg-success text-white">موفق</span>{" "}
              <span className="badge rounded-md text-xs font-medium bg-warning text-white">هشدار</span>{" "}
              <span className="badge rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>{" "}
              <span className="badge rounded-md text-xs font-medium bg-danger text-white">خطا</span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge"
              titleAs="h3"
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-full text-xs font-medium bg-primary text-white">اصلی</span>
		<span class="badge rounded-full text-xs font-medium bg-dark text-white">تیره</span> 
		<span class="badge rounded-full text-xs font-medium bg-success text-white">موفق</span>
		<span class="badge rounded-full text-xs font-medium bg-warning text-white">هشدار</span>
		<span class="badge rounded-full text-xs font-medium bg-info text-white">اطلاعات</span>
		<span class="badge rounded-full text-xs font-medium bg-danger text-white">خطا</span>
	</div>
	`}
            >
              <span className="badge rounded-full text-xs font-medium bg-primary text-white">اصلی</span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-dark text-white">تیره</span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-success text-white">موفق</span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-warning text-white">هشدار</span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-info text-white">اطلاعات</span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-danger text-white">خطا</span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat"
              titleAs="h4"
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی</span>
		<span class="badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">تیره</span> 
		<span class="badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">موفق</span>
		<span class="badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار</span>
		<span class="badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات</span>
		<span class="badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا</span>
	</div>
	`}
            >
              <span className="badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                اصلی
              </span>{" "}
              <span className="badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                تیره
              </span>{" "}
              <span className="badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                موفق
              </span>{" "}
              <span className="badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                هشدار
              </span>{" "}
              <span className="badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                اطلاعات
              </span>{" "}
              <span className="badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                خطا
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی</span>
		<span class="badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">تیره</span> 
		<span class="badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">موفق</span>
		<span class="badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار</span>
		<span class="badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات</span>
		<span class="badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا</span>
	</div>
	`}
            >
              <span className="badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                اصلی
              </span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                تیره
              </span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                موفق
              </span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                هشدار
              </span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                اطلاعات
              </span>{" "}
              <span className="badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                خطا
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge Sizes"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              code={`
	<div class="flex items-start flex-wrap justify-between mb-5">
		<span class="badge-small rounded-md text-xs font-medium bg-primary text-white">اصلی</span>
		<span class="badge-small rounded-md text-xs font-medium bg-dark text-white">تیره</span> 
		<span class="badge-small rounded-md text-xs font-medium bg-success text-white">موفق</span>
		<span class="badge-small rounded-md text-xs font-medium bg-warning text-white">هشدار</span>
		<span class="badge-small rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>
		<span class="badge-small rounded-md text-xs font-medium bg-danger text-white">خطا</span>
	</div>
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-md text-xs font-medium bg-primary text-white">اصلی</span>
		<span class="badge rounded-md text-xs font-medium bg-dark text-white">تیره</span> 
		<span class="badge rounded-md text-xs font-medium bg-success text-white">موفق</span>
		<span class="badge rounded-md text-xs font-medium bg-warning text-white">هشدار</span>
		<span class="badge rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>
		<span class="badge rounded-md text-xs font-medium bg-danger text-white">خطا</span>
	</div>
	`}
            >
              <div className="flex items-start flex-wrap justify-between mb-5">
                <span className="badge-small rounded-md text-xs font-medium bg-primary text-white">اصلی</span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-dark text-white">تیره</span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-success text-white">موفق</span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-warning text-white">هشدار</span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-danger text-white">خطا</span>
              </div>
              <div className="flex items-start flex-wrap gap-4">
                <span className="badge rounded-md text-xs font-medium bg-primary text-white">اصلی</span>{" "}
                <span className="badge rounded-md text-xs font-medium bg-dark text-white">تیره</span>{" "}
                <span className="badge rounded-md text-xs font-medium bg-success text-white">موفق</span>{" "}
                <span className="badge rounded-md text-xs font-medium bg-warning text-white">هشدار</span>{" "}
                <span className="badge rounded-md text-xs font-medium bg-info text-white">اطلاعات</span>{" "}
                <span className="badge rounded-md text-xs font-medium bg-danger text-white">خطا</span>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Sizes"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              code={`
	<div class="flex items-start flex-wrap justify-between mb-5">
		<span class="badge-small rounded-md text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی</span>
		<span class="badge-small rounded-md text-xs font-medium bg-light text-dark border border-border-color">تیره</span> 
		<span class="badge-small rounded-md text-xs font-medium bg-success-transparent text-success border border-success">موفق</span>
		<span class="badge-small rounded-md text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار</span>
		<span class="badge-small rounded-md text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات</span>
		<span class="badge-small rounded-md text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا</span>
	</div>
	<div class="flex items-start flex-wrap gap-4">
		<span class="badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی</span>
		<span class="badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">تیره</span> 
		<span class="badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">موفق</span>
		<span class="badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار</span>
		<span class="badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات</span>
		<span class="badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا</span>
	</div>
	`}
            >
              <div className="flex items-start flex-wrap justify-between mb-5">
                <span className="badge-small rounded-md text-xs font-medium bg-primary-transparent text-primary border border-primary">
                  اصلی
                </span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-light text-dark border border-border-color">
                  تیره
                </span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-success-transparent text-success border border-success">
                  موفق
                </span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-warning-transparent text-warning border border-warning">
                  هشدار
                </span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-info-transparent text-info border border-info">
                  اطلاعات
                </span>{" "}
                <span className="badge-small rounded-md text-xs font-medium bg-danger-transparent text-danger border border-danger">
                  خطا
                </span>
              </div>
              <div className="flex items-start flex-wrap gap-4">
                <span className="badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                  اصلی
                </span>{" "}
                <span className="badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                  تیره
                </span>{" "}
                <span className="badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                  موفق
                </span>{" "}
                <span className="badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                  هشدار
                </span>{" "}
                <span className="badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                  اطلاعات
                </span>{" "}
                <span className="badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                  خطا
                </span>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge with Left Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white"><i class="icon icon-check me-1"></i> اصلی</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white"><i class="icon icon-check me-1"></i> تیره</span> 
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white"><i class="icon icon-check me-1"></i> موفق</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white"><i class="icon icon-check me-1"></i> هشدار</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white"><i class="icon icon-check me-1"></i> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white"><i class="icon icon-check me-1"></i> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">
                <i className="icon icon-check me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">
                <i className="icon icon-check me-1" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">
                <i className="icon icon-check me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">
                <i className="icon icon-check me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">
                <i className="icon icon-check me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">
                <i className="icon icon-check me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge with Left Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white"><i class="icon icon-check me-1"></i> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white"><i class="icon icon-check me-1"></i> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white"><i class="icon icon-check me-1"></i> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white"><i class="icon icon-check me-1"></i> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white"><i class="icon icon-check me-1"></i> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white"><i class="icon icon-check me-1"></i> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">
                <i className="icon icon-check me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">
                <i className="icon icon-check me-1" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">
                <i className="icon icon-check me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">
                <i className="icon icon-check me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">
                <i className="icon icon-check me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">
                <i className="icon icon-check me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat with Left Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary"><i class="icon icon-check me-1"></i> اصلی</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color"><i class="icon icon-check me-1"></i> تیره</span> 
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success"><i class="icon icon-check me-1"></i> موفق</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning"><i class="icon icon-check me-1"></i> هشدار</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info"><i class="icon icon-check me-1"></i> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger"><i class="icon icon-check me-1"></i> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <i className="icon icon-check me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                <i className="icon icon-check me-1" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                <i className="icon icon-check me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <i className="icon icon-check me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                <i className="icon icon-check me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <i className="icon icon-check me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded with Left Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary"><i class="icon icon-check me-1"></i> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color"><i class="icon icon-check me-1"></i> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success"><i class="icon icon-check me-1"></i> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning"><i class="icon icon-check me-1"></i> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info"><i class="icon icon-check me-1"></i> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger"><i class="icon icon-check me-1"></i> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <i className="icon icon-check me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                <i className="icon icon-check me-1" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                <i className="icon icon-check me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <i className="icon icon-check me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                <i className="icon icon-check me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <i className="icon icon-check me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge with Right Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">
                {"Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">
                {"Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">
                {"Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">
                {"Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">
                {"Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">
                {"Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge with Right Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">
                {"Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">
                {"Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">
                {"Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">
                {"Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">
                {"Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">
                {"Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat with Right Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                {"Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                {"Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                {"Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                {"Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                {"Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                {"Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded with Right Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                {"Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                {"Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                {"Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                {"Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                {"Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                {"Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge with Dot"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> اصلی</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> تیره</span> 
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> موفق</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> هشدار</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge with Dot"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white"><span class="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white"></span> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">
                <span className="bg-white w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat with Dot"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary"><span class="bg-primary w-1.5 h-1.5 block rounded-full me-1"></span> اصلی</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color"><span class="bg-dark w-1.5 h-1.5 block rounded-full me-1"></span> تیره</span> 
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success"><span class="bg-success w-1.5 h-1.5 block rounded-full me-1"></span> موفق</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning"><span class="bg-warning w-1.5 h-1.5 block rounded-full me-1"></span> هشدار</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info"><span class="bg-info w-1.5 h-1.5 block rounded-full me-1"></span> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger"><span class="bg-danger w-1.5 h-1.5 block rounded-full me-1"></span> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <span className="bg-primary w-1.5 h-1.5 block rounded-full me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                <span className="bg-dark w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white!" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                <span className="bg-success w-1.5 h-1.5 block rounded-full me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <span className="bg-warning w-1.5 h-1.5 block rounded-full me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                <span className="bg-info w-1.5 h-1.5 block rounded-full me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <span className="bg-danger w-1.5 h-1.5 block rounded-full me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded with Dot"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary"><span class="bg-primary w-1.5 h-1.5 block rounded-full me-1"></span> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color"><span class="bg-dark w-1.5 h-1.5 block rounded-full me-1"></span> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success"><span class="bg-success w-1.5 h-1.5 block rounded-full me-1"></span> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning"><span class="bg-warning w-1.5 h-1.5 block rounded-full me-1"></span> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info"><span class="bg-info w-1.5 h-1.5 block rounded-full me-1"></span> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger"><span class="bg-danger w-1.5 h-1.5 block rounded-full me-1"></span> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <span className="bg-primary w-1.5 h-1.5 block rounded-full me-1" />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                <span className="bg-dark w-1.5 h-1.5 block rounded-full me-1 dark:bg-dark-white!" />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                <span className="bg-success w-1.5 h-1.5 block rounded-full me-1" />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <span className="bg-warning w-1.5 h-1.5 block rounded-full me-1" />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                <span className="bg-info w-1.5 h-1.5 block rounded-full me-1" />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <span className="bg-danger w-1.5 h-1.5 block rounded-full me-1" />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge with Image"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اصلی</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> تیره</span> 
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> موفق</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> هشدار</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge with Image"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat with Image"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اصلی</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> تیره</span> 
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> موفق</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> هشدار</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded with Image"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اصلی</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> تیره</span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> موفق</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> هشدار</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اطلاعات</span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> خطا</span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Primary"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Dark"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Success"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Warning"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Info"}
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Error"}
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Default Badge with Image & Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-primary text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-dark text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-success text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-warning text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-info text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-md text-xs font-medium bg-danger text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Rounded Badge with Image & Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              cardClassName="mb-6"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> تیره<i class="icon icon-x ms-1"></i></span> 
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-dark text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger text-white">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Flat with Image & Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> تیره<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-xs" alt="avatar"> خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-light text-dark border border-border-color">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-success-transparent text-success border border-success">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-info-transparent text-info border border-info">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-lg text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-xs"
                  alt="avatar"
                />
                {" Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Ghost Badge Rounded with Image & Icon"
              titleAs="h5"
              titleClassName=""
              cardRadiusClassName="rounded-xl"
              contentClassName="flex items-start flex-wrap gap-4"
              code={`
	<div class="flex items-start flex-wrap gap-4">
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اصلی<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> تیره<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> موفق<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> هشدار<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> اطلاعات<i class="icon icon-x ms-1"></i></span>
		<span class="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger"><img src="assets/img/avatar/avatar-01.jpg" class="w-3 h-3 me-1 rounded-full" alt="avatar"> خطا<i class="icon icon-x ms-1"></i></span>
	</div>
	`}
            >
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-primary-transparent text-primary border border-primary">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Primary "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-light text-dark border border-border-color">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Dark "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-success-transparent text-success border border-success">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Success "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-warning-transparent text-warning border border-warning">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Warning "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-info-transparent text-info border border-info">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Info "}
                <i className="icon icon-x ms-1" />
              </span>{" "}
              <span className="inline-flex items-center badge rounded-full text-xs font-medium bg-danger-transparent text-danger border border-danger">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="w-3 h-3 me-1 rounded-full"
                  alt="avatar"
                />
                {" Error "}
                <i className="icon icon-x ms-1" />
              </span>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiBadges;
