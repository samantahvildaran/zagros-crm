import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const PRE_CLASS = "relative mt-4 p-0! bg-dark text-gray-100 overflow-hidden";

const UiBreadcrumb = () => {
  return (
    <>
      <Breadcrumb title="مسیر راهنما" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-baseline">
            <PreviewCodeToggle
              blankLineBeforeCode
              preClassName={PRE_CLASS}
              title="Default Breadcrumb"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<div class="preview-content">
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">/</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				کتابخانه
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">/</li>
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					کتابخانه
				</a>
			</li>
			<li class="inline-flex items-center">/</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				Data
			</li>
		</ol>
	</div>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Library "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Library "}
                  </Link>
                </li>
                <li className="inline-flex items-center">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Data "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              blankLineBeforeCode
              preClassName={PRE_CLASS}
              title="Arrow Style"
              titleAs="h3"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<div class="preview-content">
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-chevrons-right"></i>
			</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				کتابخانه
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-chevrons-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					کتابخانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-chevrons-right"></i>
			</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				Data
			</li>
		</ol>
	</div>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-chevrons-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Library "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-chevrons-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Library "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-chevrons-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Data "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              blankLineBeforeCode
              preClassName={PRE_CLASS}
              title="Pipe Style"
              titleAs="h4"
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<div class="preview-content">
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				کتابخانه
			</li>
		</ol>

		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2">
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					خانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center text-gray-600 hover:text-primary" href="#">
					کتابخانه
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center font-medium text-dark" aria-current="page">
				Data
			</li>
		</ol>

	</div>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Library "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Library "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Data "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              preClassName={PRE_CLASS}
              title="Breadcrumb with Icon"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<ol class="flex flex-wrap items-center whitespace-nowrap gap-2"> 
		<li class="inline-flex items-center">
			<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
				<i class="icon icon-house me-2"></i> خانه
			</a> 
		</li>
		<li class="inline-flex items-center">
			<i class="icon icon-arrow-right"></i>
		</li>
		<li class="inline-flex items-center">
			<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
				کتابخانه
			</a>
		</li>
		<li class="inline-flex items-center">
			<i class="icon icon-arrow-right"></i>
		</li>
		<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
			Data
		</li>
	</ol>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 mb-3">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Library "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" Library "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Data "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              blankLineBeforeCode
              preClassName={PRE_CLASS}
              title="Colored Breadcrumb"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<div class="preview-content">
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-primary p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center text-white" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
					App Center
				</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center font-medium text-white" aria-current="page">
					Application
				</li>
			</ol>

			<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-info p-3 rounded-lg mb-4">
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						<i class="icon icon-house me-2"></i> خانه
					</a>
					</li>
					<li class="inline-flex items-center text-white">/</li>
					<li class="inline-flex items-center">
						<a class="flex items-center text-white" href="#">
							App Center
						</a>
					</li>
					<li class="inline-flex items-center text-white">/</li>
					<li class="inline-flex items-center font-medium text-white" aria-current="page">
						Application
					</li>
			</ol>

			<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-dark p-3 rounded-lg mb-4">
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						<i class="icon icon-house me-2"></i> خانه
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						App Center
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center font-medium text-white" aria-current="page">
					Application
				</li>
			</ol>

			<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-warning p-3 rounded-lg mb-4">
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						<i class="icon icon-house me-2"></i> خانه
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						App Center
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center font-medium text-white" aria-current="page">
					Application
				</li>
			</ol>

			<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-success p-3 rounded-lg mb-4">
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						<i class="icon icon-house me-2"></i> خانه
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center">
					<a class="flex items-center text-white" href="#">
						App Center
					</a>
				</li>
				<li class="inline-flex items-center text-white">/</li>
				<li class="inline-flex items-center font-medium text-white" aria-current="page">
					Application
				</li>
			</ol>

			<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 bg-danger p-3 rounded-lg">
			<li class="inline-flex items-center">
				<a class="flex items-center text-white" href="#">
						<i class="icon icon-house me-2"></i> خانه
				</a>
			</li>
			<li class="inline-flex items-center text-white">/</li>
			<li class="inline-flex items-center">
				<a class="flex items-center text-white" href="#">
						App Center
				</a>
			</li>
			<li class="inline-flex items-center text-white">/</li>
			<li class="inline-flex items-center font-medium text-white" aria-current="page">
				Application
			</li>
		</ol>
	</div>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-primary p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-info p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-dark p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-warning p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-success p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 bg-danger p-3 rounded-lg">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-white" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center text-white">{" / "}</li>
                <li className="inline-flex items-center  font-medium text-white" aria-current="page">
                  {" Application "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              preClassName={PRE_CLASS}
              title="Ghost Breadcrumb"
              titleAs="h5"
              titleClassName=""
              codeMaxHeightClassName="max-h-[300px]"
              code={`
	<div> 
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-primary bg-primary-transparent p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol>  
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-info bg-info-transparent p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol>  
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-dark bg-gray-transparent p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol>
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-warning bg-warning-transparent p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol>  
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-success bg-success-transparent p-3 rounded-lg mb-4">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol>   
		<ol class="flex flex-wrap items-center whitespace-nowrap gap-2 border border-danger bg-danger-transparent p-3 rounded-lg">
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					<i class="icon icon-house me-2"></i> خانه
				</a> 
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center">
				<a class="flex items-center  text-gray-600 hover:text-primary" href="#">
					App Center 
				</a>
			</li>
			<li class="inline-flex items-center">
				<i class="icon icon-arrow-right"></i>
			</li>
			<li class="inline-flex items-center  font-medium text-dark" aria-current="page">
				Application
			</li>
		</ol> 
	</div>
	`}
            >
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-primary bg-primary-transparent p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-info bg-info-transparent p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-dark bg-gray-transparent p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-warning bg-warning-transparent p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-success bg-success-transparent p-3 rounded-lg mb-4">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
              <ol className="flex flex-wrap items-center whitespace-nowrap gap-2 border border-danger bg-danger-transparent p-3 rounded-lg">
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    <i className="icon icon-house me-2" />
                    {" Home "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center">
                  <Link className="flex items-center  text-gray-600 hover:text-primary" to="#">
                    {" App Center "}
                  </Link>
                </li>
                <li className="inline-flex items-center">
                  <i className="icon icon-arrow-right" />
                </li>
                <li className="inline-flex items-center  font-medium text-dark" aria-current="page">
                  {" Application "}
                </li>
              </ol>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiBreadcrumb;
