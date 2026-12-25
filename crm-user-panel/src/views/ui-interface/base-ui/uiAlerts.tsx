import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const CODE_CLASS = "language-html block w-full max-h-[450px] mb-[-21px] mt-[-10px]! overflow-auto p-4 pr-16";

const UiAlerts = () => {
  return (
    <>
      <Breadcrumb title="هشدارها" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-baseline">
            <PreviewCodeToggle
              blankLineBeforeCode
              codeClassName={CODE_CLASS}
              title="Basic Alerts"
              contentClassName="border-dashed border-primary border px-4.5 py-5 rounded-md"
              code={`
	<div class="border-dashed border-primary border px-4.5 py-5 rounded-md">

		<div role="alert" class="p-4 font-medium bg-primary rounded-lg text-white mb-3">
			This is a simple alert
		</div>

		<div role="alert" class="p-4 font-medium bg-dark rounded-lg text-white mb-3">
			This is a simple alert
		</div>

		<div role="alert" class="p-4 font-medium bg-warning rounded-lg text-white mb-3">
			This is a simple alert
		</div>

		<div role="alert" class="p-4 font-medium bg-info rounded-lg text-white mb-3">
			This is a simple alert
		</div>

		<div role="alert" class="p-4 font-medium bg-success rounded-lg text-white mb-3">
			This is a simple alert
		</div>

		<div role="alert" class="p-4 font-medium bg-danger rounded-lg text-white">
			This is a simple alert
		</div>

	</div>
	`}
            >
              <div role="alert" className="p-4 font-medium bg-primary rounded-lg text-white mb-3">
                This is a simple alert
              </div>
              <div role="alert" className="p-4 font-medium bg-dark rounded-lg text-white mb-3">
                This is a simple alert
              </div>
              <div role="alert" className="p-4 font-medium bg-warning rounded-lg text-white mb-3">
                This is a simple alert
              </div>
              <div role="alert" className="p-4 font-medium bg-info rounded-lg text-white mb-3">
                This is a simple alert
              </div>
              <div role="alert" className="p-4 font-medium bg-success rounded-lg text-white mb-3">
                This is a simple alert
              </div>
              <div role="alert" className="p-4 font-medium bg-danger rounded-lg text-white">
                This is a simple alert
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              blankLineBeforeCode
              codeClassName={CODE_CLASS}
              title="Ghost Alerts"
              titleAs="h3"
              contentClassName="border-dashed border-primary border px-4.5 py-5 rounded-md"
              code={`
	<div class="border-dashed border-primary border px-4.5 py-5 rounded-md">

		<div role="alert" class="p-4 font-medium bg-primary-transparent rounded-lg text-primary mb-3">
			This is a simple primary alert
		</div>

		<div role="alert" class="p-4 font-medium bg-gray-transparent rounded-lg text-dark mb-3">
			This is a simple light alert
		</div>

		<div role="alert" class="p-4 font-medium bg-warning-transparent rounded-lg text-warning mb-3">
			This is a simple warning alert
		</div>

		<div role="alert" class="p-4 font-medium bg-info-transparent rounded-lg text-info mb-3">
			This is a simple info alert
		</div>

		<div role="alert" class="p-4 font-medium bg-success-transparent rounded-lg text-success mb-3">
			This is a simple success alert
		</div>

		<div role="alert" class="p-4 font-medium bg-danger-transparent rounded-lg text-danger">
			This is a simple error alert
		</div>

	</div>
	`}
            >
              <div role="alert" className="p-4 font-medium bg-primary-transparent rounded-lg text-primary mb-3">
                This is a simple primary alert
              </div>
              <div role="alert" className="p-4 font-medium bg-gray-transparent rounded-lg text-dark mb-3">
                This is a simple light alert
              </div>
              <div role="alert" className="p-4 font-medium bg-warning-transparent rounded-lg text-warning mb-3">
                This is a simple warning alert
              </div>
              <div role="alert" className="p-4 font-medium bg-info-transparent rounded-lg text-info mb-3">
                This is a simple info alert
              </div>
              <div role="alert" className="p-4 font-medium bg-success-transparent rounded-lg text-success mb-3">
                This is a simple success alert
              </div>
              <div role="alert" className="p-4 font-medium bg-danger-transparent rounded-lg text-danger">
                This is a simple error alert
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Outline Alerts"
              titleAs="h4"
              contentClassName="border-dashed border-primary border px-4.5 py-5 rounded-md"
              code={`
	<div class="border-dashed border-primary border px-4.5 py-5 rounded-md">

		<div role="alert" class="p-4 font-medium border border-primary rounded-lg text-primary mb-3">
			This is a simple primary alert
		</div>

		<div role="alert" class="p-4 font-medium border border-border-color rounded-lg text-dark mb-3">
			This is a simple dark alert
		</div>

		<div role="alert" class="p-4 font-medium border border-warning rounded-lg text-warning mb-3">
			This is a simple warning alert
		</div>

		<div role="alert" class="p-4 font-medium border border-info rounded-lg text-info mb-3">
			This is a simple info alert
		</div>

		<div role="alert" class="p-4 font-medium border border-success rounded-lg text-success mb-3">
			This is a simple success alert
		</div>

		<div role="alert" class="p-4 font-medium border border-danger rounded-lg text-danger">
			This is a simple error  alert
		</div>

	</div>
		`}
            >
              <div role="alert" className="p-4 font-medium border border-primary rounded-lg text-primary mb-3">
                This is a simple primary alert
              </div>
              <div role="alert" className="p-4 font-medium border border-border-color rounded-lg text-dark mb-3">
                This is a simple dark alert
              </div>
              <div role="alert" className="p-4 font-medium border border-warning rounded-lg text-warning mb-3">
                This is a simple warning alert
              </div>
              <div role="alert" className="p-4 font-medium border border-info rounded-lg text-info mb-3">
                This is a simple info alert
              </div>
              <div role="alert" className="p-4 font-medium border border-success rounded-lg text-success mb-3">
                This is a simple success alert
              </div>
              <div role="alert" className="p-4 font-medium border border-danger rounded-lg text-danger">
                This is a simple error alert
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Alerts with Icons"
              titleAs="h5"
              titleClassName=""
              contentClassName="border-dashed border-primary border px-4.5 py-5 rounded-md"
              code={`
	<div class="border-dashed border-primary border px-4.5 py-5 rounded-md">

		<div role="alert" class="flex items-center p-4 font-medium bg-primary-transparent rounded-lg text-primary mb-3">
			<i class="icon icon-info me-1"></i>This is a primary alert
		</div>

		<div role="alert" class="flex items-center p-4 font-medium bg-gray-transparent rounded-lg text-dark mb-3">
			<i class="icon icon-copy-check me-1"></i>This is a light alert
		</div>

		<div role="alert" class="flex items-center p-4 font-medium bg-warning-transparent rounded-lg text-warning mb-3">
			<i class="icon icon-triangle-alert me-1"></i>This is a  warning alert
		</div>

		<div role="alert" class="flex items-center p-4 font-medium bg-info-transparent rounded-lg text-info mb-3">
			<i class="icon icon-badge-info me-1"></i>This is a info alert
		</div>

		<div role="alert" class="flex items-center p-4 font-medium bg-success-transparent rounded-lg text-success mb-3">
			<i class="icon icon-badge-check me-1"></i>This is a success alert
		</div>

		<div role="alert" class="flex items-center p-4 font-medium bg-danger-transparent rounded-lg text-danger">
			<i class="icon icon-octagon-alert me-1"></i>This is a error alert
		</div>

	</div>
	`}
            >
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-primary-transparent rounded-lg text-primary mb-3"
              >
                <i className="icon icon-info me-1" />
                This is a primary alert
              </div>
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-gray-transparent rounded-lg text-dark mb-3"
              >
                <i className="icon icon-copy-check me-1" />
                This is a light alert
              </div>
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-warning-transparent rounded-lg text-warning mb-3"
              >
                <i className="icon icon-triangle-alert me-1" />
                This is a warning alert
              </div>
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-info-transparent rounded-lg text-info mb-3"
              >
                <i className="icon icon-badge-info me-1" />
                This is a info alert
              </div>
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-success-transparent rounded-lg text-success mb-3"
              >
                <i className="icon icon-badge-check me-1" />
                This is a success alert
              </div>
              <div
                role="alert"
                className="flex items-center p-4 font-medium bg-danger-transparent rounded-lg text-danger"
              >
                <i className="icon icon-octagon-alert me-1" />
                This is a error alert
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Alert with List"
              titleAs="h5"
              titleClassName=""
              contentClassName="p-4 bg-danger-transparent rounded-lg"
              code={`
	<div class="p-4 bg-danger-transparent rounded-lg">
		<p class="text-danger flex items-center font-medium mb-2.5">
			<i class="icon icon-octagon-alert me-1"></i>
			There were 2 errors with your submission
		</p> 
		<ul>
			<li class="text-danger">Your password must be at least 8 characters</li>
			<li class="text-danger">Your password must include at least one special Character</li>
		</ul>
	</div>
	`}
            >
              <p className="text-danger flex items-center font-medium mb-2.5">
                <i className="icon icon-octagon-alert me-1" />
                {" There were 2 errors with your submission"}
              </p>
              <ul>
                <li className="text-danger">Your password must be at least 8 characters</li>
                <li className="text-danger">Your password must include at least one special Character</li>
              </ul>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              codeClassName={CODE_CLASS}
              title="Alert with Actions"
              titleAs="h5"
              titleClassName=""
              contentClassName="p-4 bg-success-transparent rounded-lg"
              code={`
	<div class="p-4 bg-success-transparent rounded-lg">
		<p class="text-success flex items-center font-medium mb-2.5">
		<i class="icon icon-octagon-alert me-1"></i>
			There were 2 success with your submission
		</p> 
		<ul>
			<li class="text-success">Your password must be at least 8 characters</li>
			<li class="text-success">Your password must include at least one special Character</li>
		</ul>
	</div>
	`}
            >
              <p className="text-success flex items-center font-medium mb-2.5">
                <i className="icon icon-octagon-alert me-1" />
                {" There were 2 success with your submission"}
              </p>
              <ul>
                <li className="text-success">Your password must be at least 8 characters</li>
                <li className="text-success">Your password must include at least one special Character</li>
              </ul>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiAlerts;
