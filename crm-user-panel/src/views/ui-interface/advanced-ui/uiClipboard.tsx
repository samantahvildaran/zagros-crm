import type { MouseEvent } from "react";
import { copyText } from "../../../utils/copyText";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

type ClipboardSource = { target: string } | { text: string };

// Cut clears the field once the copy succeeded.
const runClipboardAction = async (
  event: MouseEvent<HTMLAnchorElement>,
  action: "copy" | "cut",
  source: ClipboardSource,
) => {
  event.preventDefault();
  const element = "target" in source ? document.getElementById(source.target) : null;
  const field = element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement ? element : null;
  const value = "text" in source ? source.text : (field?.value ?? element?.textContent ?? "");
  field?.select();
  if (!(await copyText(value))) return;
  if (action === "cut" && field) field.value = "";
};

const UiClipboard = () => {
  return (
    <>
      <Breadcrumb title="کلیپ‌بورد" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-1 gap-6">
            <PreviewCodeToggle
              title="Copy from input"
              contentClassName="clipboard"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="clipboard">
        <form class="form-horizontal">
            <input type="text" id="input-copy" class="mb-4 w-full form-input border block bg-light border-border-color rounded-lg focus:border-primary disabled:opacity-50 disabled:pointer-events-none" value="http://www.admin-dashboard.com"> 
            <div class="flex flex-wrap align-items-center gap-2">
                <a class="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-target="#input-copy"><i class="icon icon-clipboard me-1"></i> Copy from Input</a>
                <a class="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:bg-gray-100 dark:border-gray-100" href="javascript:void(0);" data-clipboard-action="cut" data-clipboard-target="#input-copy"><i class="icon icon-scissors me-1"></i> Cut from Input</a>
            </div>
        </form>
    </div>  
    `}
            >
              <form className="form-horizontal" onSubmit={(event) => event.preventDefault()}>
                <input
                  type="text"
                  id="input-copy"
                  className="mb-4 w-full form-input block bg-light border border-border-color rounded-lg focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-primary"
                  defaultValue="http://www.admin-dashboard.com"
                />
                <div className="flex flex-wrap align-items-center gap-2">
                  <a
                    className="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { target: "input-copy" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy from Input"}
                  </a>{" "}
                  <a
                    className="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:bg-gray-100 dark:border-gray-100"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "cut", { target: "input-copy" })}
                  >
                    <i className="icon icon-scissors me-1" />
                    {" Cut from Input"}
                  </a>
                </div>
              </form>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Copy from input"
              titleAs="h3"
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 dark:bg-gray-100 focus:ring-0 focus:text-white text-gray-900 dark:text-dark dark:focus:text-dark focus:outline-none focus:border-border-color"
              contentClassName="clipboard"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="clipboard">
        <form class="form-horizontal">
            <input type="text" id="input-copy" class="mb-4 w-full form-input border block bg-light border-border-color rounded-lg focus:border-primary disabled:opacity-50 disabled:pointer-events-none" value="http://www.admin-dashboard.com"> 
            <div class="flex flex-wrap align-items-center gap-2">
                <a class="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-target="#input-copy"><i class="icon icon-clipboard me-1"></i> Copy from Input</a>
                <a class="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white" href="javascript:void(0);" data-clipboard-action="cut" data-clipboard-target="#input-copy"><i class="icon icon-scissors me-1"></i> Cut from Input</a>
            </div>
        </form>
    </div>  
    `}
            >
              <form className="form-horizontal" onSubmit={(event) => event.preventDefault()}>
                <input
                  type="text"
                  id="input-copy2"
                  className="mb-4 w-full form-input block bg-light border border-border-color rounded-lg focus:ring-0 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:border-primary"
                  defaultValue="http://www.admin-dashboard.com"
                />
                <div className="flex flex-wrap align-items-center gap-2">
                  <a
                    className="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { target: "input-copy2" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy from Input"}
                  </a>{" "}
                  <a
                    className="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white dark:bg-gray-100 dark:border-gray-100"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "cut", { target: "input-copy2" })}
                  >
                    <i className="icon icon-scissors me-1" />
                    {" Cut from Input"}
                  </a>
                </div>
              </form>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Copy from Text Area"
              titleAs="h4"
              buttonClassName="flex items-center gap-2 border py-1.5 px-2.5 text-xs border-border-color font-semibold rounded-md bg-light-200 dark:bg-gray-100 focus:ring-0 focus:text-white text-gray-900 dark:text-dark dark:focus:text-dark focus:outline-none focus:border-border-color"
              contentClassName="clipboard"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="clipboard">
        <form class="form-horizontal">
            <textarea id="textarea-copy" class="border mb-4 py-2.5 px-2.5 sm:py-2.5 sm:px-2.5 block w-full bg-light border-border-color rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" rows="3">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</textarea>
            <div class="flex flex-wrap align-items-center gap-2">
                <a class="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-target="#textarea-copy"><i class="icon icon-clipboard me-1"></i> Copy from Input</a>
                <a class="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color hover:text-white" href="javascript:void(0);" data-clipboard-action="cut" data-clipboard-target="#textarea-copy"><i class="icon icon-scissors me-1"></i> Cut from Input</a>
            </div>
        </form>
    </div>  
    `}
            >
              <form className="form-horizontal" onSubmit={(event) => event.preventDefault()}>
                <textarea
                  id="textarea-copy"
                  className="border mb-4 py-2.5 px-2.5 sm:py-2.5 sm:px-2.5 block w-full bg-light border-border-color rounded-lg sm:text-sm text-xs focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none"
                  rows={3}
                  defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                />
                <div className="flex flex-wrap align-items-center gap-2">
                  <a
                    className="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { target: "textarea-copy" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy from Input"}
                  </a>{" "}
                  <a
                    className="btn inline-flex items-center bg-dark border border-dark text-white text-center hover:bg-black hover:border-border-color dark:bg-gray-100 dark:border-gray-100 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "cut", { target: "textarea-copy" })}
                  >
                    <i className="icon icon-scissors me-1" />
                    {" Cut from Input"}
                  </a>
                </div>
              </form>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Copy Text from Paragraph"
              titleAs="h5"
              titleClassName=""
              contentClassName="clipboard"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="clipboard">
        <form class="form-horizontal">
            <p class="mb-1">Here is your OTP <span id="paragraph-copy1">22991</span>.</p>
            <p class="mb-4">Please do not share it to anyone</p> 
            <div class="flex flex-wrap align-items-center gap-2">
                <a class="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-target="#paragraph-copy1"><i class="icon icon-clipboard me-1"></i> Copy from Input</a> 
            </div>
        </form>
    </div>  
    `}
            >
              <form className="form-horizontal" onSubmit={(event) => event.preventDefault()}>
                <p className="mb-1">
                  {"Here is your OTP "}
                  <span id="paragraph-copy1">22991</span>.
                </p>
                <p className="mb-4">Please do not share it to anyone</p>
                <div className="flex flex-wrap align-items-center gap-2">
                  <a
                    className="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { target: "paragraph-copy1" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy from Input"}
                  </a>
                </div>
              </form>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Copy Hidden Text (Advanced)"
              titleAs="h5"
              titleClassName=""
              contentClassName="clipboard"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="clipboard">
        <form class="form-horizontal">
            <p class="mb-4">Link -> <span id="advanced-paragraph">http://www.example.com/example</span></p>
            <div class="flex flex-wrap align-items-center gap-2">
                <a class="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-target="#advanced-paragraph"><i class="icon icon-clipboard me-1"></i> Copy from Input</a>
                <a class="btn inline-flex items-center bg-warning border border-warning text-white text-center hover:bg-warning-900 hover:border-warning-900 hover:text-white" href="javascript:void(0);" data-clipboard-action="copy" data-clipboard-text="2291"><i class="icon icon-clipboard me-1"></i> Copy Hidden Code</a>
            </div>
        </form>
    </div> 
    `}
            >
              <form className="form-horizontal" onSubmit={(event) => event.preventDefault()}>
                <p className="mb-4">
                  {"Link -> "}
                  <span id="advanced-paragraph">http://www.example.com/example</span>
                </p>
                <div className="flex flex-wrap align-items-center gap-2">
                  <a
                    className="btn inline-flex items-center bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:border-primary-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { target: "advanced-paragraph" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy from Input"}
                  </a>{" "}
                  <a
                    className="btn inline-flex items-center bg-warning border border-warning text-white text-center hover:bg-warning-900 hover:border-warning-900 hover:text-white"
                    href="#"
                    role="button"
                    onClick={(event) => runClipboardAction(event, "copy", { text: "2291" })}
                  >
                    <i className="icon icon-clipboard me-1" />
                    {" Copy Hidden Code"}
                  </a>
                </div>
              </form>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* end grid */}
        </div>
      </main>
    </>
  );
};

export default UiClipboard;
