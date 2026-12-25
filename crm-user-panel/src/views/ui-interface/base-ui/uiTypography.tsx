import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const UiTypography = () => {
  return (
    <>
      <Breadcrumb title="تایپوگرافی" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Display Headings"
              titleAs="div"
              titleClassName="text-[17px] text-dark font-bold"
              cardClassName="lg:col-span-6 col-span-12 flex flex-col h-full"
              contentClassName="flex flex-col gap-2 flex-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex flex-col gap-2">
		<h1 class="text-[64px]">Display 1</h1>
		<h1 class="text-[56px]">Display 2</h1>
		<h1 class="text-[48px]">Display 3</h1>
		<h1 class="text-[36px]">Display 4</h1>
		<h1 class="text-[24px]">Display 5</h1>
		<h1 class="text-[18px]">Display 6</h1> 
	</div>
	`}
            >
              <h1 className="text-[64px] max-md:text-6xl">Display 1</h1>
              <h1 className="text-[56px] max-md:text-5xl">Display 2</h1>
              <h1 className="text-[48px] max-md:text-4xl">Display 3</h1>
              <h1 className="text-[36px] max-md:text-3xl">Display 4</h1>
              <h1 className="text-[24px] max-md:text-xl">Display 5</h1>
              <h1 className="text-[18px] max-md:text-base">Display 6</h1>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Headings"
              titleAs="div"
              titleClassName="text-[17px] text-dark font-bold"
              cardClassName="lg:col-span-6 col-span-12 flex flex-col h-full"
              contentClassName="flex flex-col gap-2 flex-1"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="flex flex-col gap-2">
		<h1>Heading 1</h1>
		<h2>Heading 2</h2>
		<h3>Heading 3</h3>
		<h4>Heading 4</h4>
		<h5>Heading 5</h5>
		<h6>Heading 6</h6> 
	</div>
	`}
            >
              <h1>Heading 1</h1>
              <h2>Heading 2</h2>
              <h3>Heading 3</h3>
              <h4>Heading 4</h4>
              <h5>Heading 5</h5>
              <h6>Heading 6</h6>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiTypography;
