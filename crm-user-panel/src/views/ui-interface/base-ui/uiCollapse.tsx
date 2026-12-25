import { useCollapse } from "../../../hooks/useCollapse";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiCollapse = () => {
  const { ref: basicRef, style: basicStyle, open: basicOpen, toggle: toggleBasic } = useCollapse();
  const {
    ref: horizontalRef,
    style: horizontalStyle,
    open: horizontalOpen,
    toggle: toggleHorizontal,
  } = useCollapse("width");
  const {
    ref: collapseOneRef,
    style: collapseOneStyle,
    open: collapseOneOpen,
    toggle: toggleCollapseOne,
  } = useCollapse();
  const {
    ref: collapseTwoRef,
    style: collapseTwoStyle,
    open: collapseTwoOpen,
    toggle: toggleCollapseTwo,
  } = useCollapse();
  const toggleBoth = () => {
    toggleCollapseOne();
    toggleCollapseTwo();
  };

  return (
    <>
      <Breadcrumb title="جمع‌شونده" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6 items-baseline">
            <PreviewCodeToggle
              title="جمع‌شونده"
              cardClassName="sm:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div> 
		<div class="flex flex-wrap items-center gap-2">
			<a href="javascript:void(0)" class="btn bg-primary text-white rounded-lg" data-collapse-btn>
				Link with click
			</a> 
			<button type="button" class="btn bg-primary text-white rounded-lg" data-collapse-btn>
				Button with click
			</button>
		</div> 
		<div class="overflow-hidden transition-all duration-300 max-h-0" data-collapse-box>
			<div class="p-4 mt-4 bg-light rounded-lg border border-border-color">
				Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.
				Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.
			</div>
		</div>
	</div> 
	`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="#"
                  role="button"
                  className="btn bg-primary text-white rounded-lg"
                  aria-expanded={basicOpen}
                  onClick={(event) => {
                    event.preventDefault();
                    toggleBasic();
                  }}
                >
                  {" Link with click "}
                </a>{" "}
                <button
                  type="button"
                  className="btn bg-primary text-white rounded-lg"
                  aria-expanded={basicOpen}
                  onClick={toggleBasic}
                >
                  {" Button with click "}
                </button>
              </div>
              <div ref={basicRef} style={basicStyle} className="overflow-hidden transition-all duration-300 max-h-0">
                <div className="p-4 mt-4 bg-light rounded-lg border border-border-color">
                  {
                    " Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. "
                  }
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Collapse Horizontal"
              titleAs="h3"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div>
		<button type="button" class="btn bg-primary text-white rounded-lg" data-collapse-btn>
			Toggle with collapse
		</button> 
		<div class="overflow-hidden transition-all duration-300 w-0" data-collapse-box>
			<div class="p-4 mt-4 bg-light rounded-lg border border-border-color w-[350px]">
				Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.
				Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.
			</div>
		</div>
	</div>
	`}
            >
              <button
                type="button"
                className="btn bg-primary text-white rounded-lg"
                aria-expanded={horizontalOpen}
                onClick={toggleHorizontal}
              >
                {" Toggle with collapse "}
              </button>
              <div
                ref={horizontalRef}
                style={horizontalStyle}
                className="overflow-hidden transition-all duration-300 w-0"
              >
                <div className="p-4 mt-4 bg-light rounded-lg border border-border-color w-[350px]">
                  {
                    " Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. "
                  }
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Multiple Targets"
              titleAs="h4"
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div> 
		<div class="flex flex-wrap items-center gap-2">
			<button class="btn bg-primary text-white rounded-lg px-4 py-2.5" data-collapse-target="#collapseOne">
				Toggle first element
			</button>
			<button class="btn bg-primary text-white rounded-lg px-4 py-2.5" data-collapse-target="#collapseTwo">
				Toggle second element
			</button>
			<button class="btn bg-primary text-white rounded-lg px-4 py-2.5" data-collapse-target="#collapseOne,#collapseTwo">
				Toggle both elements
			</button>
		</div> 
		<div class="lg:flex gap-3 block"> 
			<div id="collapseOne" class="overflow-hidden transition-all duration-300 max-h-0">
				<div class="p-4 mt-4 mb-1 bg-light rounded-lg border border-border-color">
					Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.
					Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.
				</div>
			</div> 
			<div id="collapseTwo" class="overflow-hidden transition-all duration-300 max-h-0">
				<div class="p-4 mt-4 mb-1 bg-light rounded-lg border border-border-color">
					Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid.
					Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.
				</div>
			</div>
		</div> 
	</div> 
	`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  className="btn bg-primary text-white rounded-lg px-4 py-2.5"
                  aria-controls="collapseOne"
                  aria-expanded={collapseOneOpen}
                  onClick={toggleCollapseOne}
                  type="button"
                >
                  {" Toggle first element "}
                </button>{" "}
                <button
                  className="btn bg-primary text-white rounded-lg px-4 py-2.5"
                  aria-controls="collapseTwo"
                  aria-expanded={collapseTwoOpen}
                  onClick={toggleCollapseTwo}
                  type="button"
                >
                  {" Toggle second element "}
                </button>{" "}
                <button
                  className="btn bg-primary text-white rounded-lg px-4 py-2.5"
                  aria-controls="collapseOne collapseTwo"
                  aria-expanded={collapseOneOpen && collapseTwoOpen}
                  onClick={toggleBoth}
                  type="button"
                >
                  {" Toggle both elements "}
                </button>
              </div>
              <div className="lg:flex gap-3 block mt-2">
                <div
                  id="collapseOne"
                  ref={collapseOneRef}
                  style={collapseOneStyle}
                  className="overflow-hidden transition-all duration-300 max-h-0"
                >
                  <div className="p-4 mt-4 mb-1 bg-light rounded-lg border border-border-color">
                    {
                      " Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. "
                    }
                  </div>
                </div>
                <div
                  id="collapseTwo"
                  ref={collapseTwoRef}
                  style={collapseTwoStyle}
                  className="overflow-hidden transition-all duration-300 max-h-0"
                >
                  <div className="p-4 mt-4 mb-1 bg-light rounded-lg border border-border-color">
                    {
                      " Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. "
                    }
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

export default UiCollapse;
