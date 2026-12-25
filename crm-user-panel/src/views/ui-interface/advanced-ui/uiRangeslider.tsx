import { useEffect, useState } from "react";
import { PipsMode, type API, type Options } from "nouislider";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";
import NoUiSlider from "../../../components/range-slider/NoUiSlider";

const BASIC_OPTIONS: Options = { start: 127, connect: "lower", range: { min: 0, max: 255 } };
const MULTI_ELEMENT_OPTIONS: Options = { start: [20, 80], connect: true, range: { min: 0, max: 100 } };
const NON_LINEAR_OPTIONS: Options = {
  connect: true,
  behaviour: "tap",
  start: [500, 4000],
  range: { min: [0], "10%": [500, 500], "50%": [4000, 1000], max: [10000] },
};
const lockingOptions = (start: number): Options => ({ start, animate: false, range: { min: 50, max: 100 } });
const MERGING_TOOLTIPS_OPTIONS: Options = {
  start: [20, 75],
  connect: true,
  tooltips: [true, true],
  range: { min: 0, max: 100 },
};
const SOFT_OPTIONS: Options = {
  start: 50,
  range: { min: 0, max: 100 },
  pips: { mode: PipsMode.Values, values: [20, 80], density: 4 },
};
const COLOR_OPTIONS: Options = {
  start: 127,
  connect: [true, false],
  orientation: "vertical",
  range: { min: 0, max: 255 },
  format: { to: (value) => value.toFixed(0), from: Number },
};
const VERTICAL_STYLE = { height: "200px" };
const MULTI_RANGE_OPTIONS: Options = {
  start: [40, 60],
  orientation: "vertical",
  behaviour: "drag",
  connect: true,
  range: { min: 0, max: 100 },
};
const CONNECT_UPPER_OPTIONS: Options = {
  start: 40,
  orientation: "vertical",
  behaviour: "drag",
  connect: "upper",
  range: { min: 0, max: 100 },
};
const VERTICAL_TOOLTIP_OPTIONS: Options = {
  start: 10,
  orientation: "vertical",
  behaviour: "drag",
  tooltips: true,
  range: { min: 0, max: 100 },
};

// Soft limits: releasing the handle outside 20–80 snaps it back to the nearest limit.
const keepWithinSoftLimits = (slider: API) => {
  slider.on("change", (values, handle) => {
    const value = Number(values[handle]);
    if (value < 20) slider.set(20);
    else if (value > 80) slider.set(80);
  });
};

// Tooltips closer than `threshold` percent merge into one, joined by `separator`.
function mergeTooltips(slider: API, threshold: number, separator: string) {
  const textIsRtl = getComputedStyle(slider.target).direction === "rtl";
  const isRtl = slider.options.direction === "rtl";
  const isVertical = slider.options.orientation === "vertical";
  const tooltips = slider.getTooltips() ?? [];
  const origins = slider.getOrigins();
  tooltips.forEach((tooltip, index) => {
    if (tooltip) origins[index].appendChild(tooltip);
  });

  slider.on("update", (values, _handle, _unencoded, _tap, positions) => {
    const pools: number[][] = [[]];
    const poolPositions: number[][] = [[]];
    const poolValues: (string | number)[][] = [[]];
    let atPool = 0;
    if (tooltips[0]) {
      pools[0][0] = 0;
      poolPositions[0][0] = positions[0];
      poolValues[0][0] = values[0];
    }
    for (let i = 1; i < positions.length; i++) {
      if (!tooltips[i] || positions[i] - positions[i - 1] > threshold) {
        atPool++;
        pools[atPool] = [];
        poolValues[atPool] = [];
        poolPositions[atPool] = [];
      }
      if (tooltips[i]) {
        pools[atPool].push(i);
        poolValues[atPool].push(values[i]);
        poolPositions[atPool].push(positions[i]);
      }
    }
    pools.forEach((pool, poolIndex) => {
      pool.forEach((handleNumber, j) => {
        const tooltip = tooltips[handleNumber];
        if (!tooltip) return;
        if (j < pool.length - 1) {
          tooltip.style.display = "none";
          return;
        }
        const total = poolPositions[poolIndex].reduce((sum, position) => sum + (1000 - position), 0);
        const lastOffset = 1000 - poolPositions[poolIndex][isRtl ? 0 : pool.length - 1];
        const offset = (textIsRtl && !isVertical ? 100 : 0) + total / pool.length - lastOffset;
        tooltip.innerHTML = poolValues[poolIndex].join(separator);
        tooltip.style.display = "block";
        tooltip.style[isVertical ? "bottom" : "right"] = `${offset}%`;
      });
    });
  });
}

const UiRangeslider = () => {
  // Value Range Slider: "value, percent%" under each handle.
  const [nonLinearValues, setNonLinearValues] = useState(["", ""]);
  const showNonLinearValues = (slider: API) => {
    slider.on("update", (values, handle, _unencoded, _tap, percents) => {
      const text = `${values[handle]}, ${percents[handle].toFixed(2)}%`;
      setNonLinearValues((current) => current.map((value, index) => (index === handle ? text : value)));
    });
  };

  // Locking Sliders Together: while locked, sliding one moves the other by the same amount.
  const [lockingSliders, setLockingSliders] = useState<API[]>([]);
  const [locked, setLocked] = useState(false);
  const [lockingValues, setLockingValues] = useState(["", ""]);
  const bindLockingSlider = (index: number) => (slider: API) => {
    setLockingSliders((current) => Object.assign([...current], { [index]: slider }));
    slider.on("update", (values, handle) => {
      setLockingValues((current) => current.map((value, i) => (i === index ? String(values[handle]) : value)));
    });
  };
  useEffect(() => {
    const [first, second] = lockingSliders;
    if (!first || !second) return;
    // The distance to keep, taken when a slide ends.
    let lockedValues = [Number(first.get()), Number(second.get())];
    const remember = () => {
      lockedValues = [Number(first.get()), Number(second.get())];
    };
    // While locked, the other slider keeps its distance to the moved one (crossUpdate).
    const follow = (target: API, targetIndex: number) => (values: (string | number)[], handle: number) => {
      if (!locked) return;
      target.set(Number(values[handle]) + lockedValues[targetIndex] - lockedValues[1 - targetIndex]);
    };
    first.on("change.lock", remember);
    second.on("change.lock", remember);
    first.on("slide.lock", follow(second, 1));
    second.on("slide.lock", follow(first, 0));
    return () => {
      first.off(".lock");
      second.off(".lock");
    };
  }, [lockingSliders, locked]);

  // Color Picker: the red/green/blue sliders colour the result box.
  const [colors, setColors] = useState([0, 0, 0]);
  const rgb = `rgb(${colors.join(",")})`;
  const bindColorSlider = (index: number) => (slider: API) => {
    slider.on("update", () => {
      const value = Number(slider.get());
      setColors((current) => current.map((color, i) => (i === index ? value : color)));
    });
  };

  return (
    <>
      <Breadcrumb title="اسلایدر بازه" />

      <main className="p-4 lg:p-6 pb-0 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6 items-baseline">
            <PreviewCodeToggle
              title="Basic Range Slider"
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="rangeslider_basic"></div>
    `}
            >
              <NoUiSlider className="rangeslider_basic" options={BASIC_OPTIONS} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Multi Elements Range"
              titleAs="h3"
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div id="rangeslider_multielement"></div>
    `}
            >
              <NoUiSlider id="rangeslider_multielement" options={MULTI_ELEMENT_OPTIONS} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Value Range Slider"
              titleAs="h4"
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div>
        <div id="nonlinear"></div>
        <div class="flex justify-between mt-3">
            <div class="example-val" id="lower-value"></div>
            <div class="example-val" id="upper-value"></div>
        </div>
    </div> 
    `}
            >
              <NoUiSlider id="nonlinear" options={NON_LINEAR_OPTIONS} onCreate={showNonLinearValues} />
              <div className="flex justify-between mt-3">
                <div className="example-val" id="lower-value">
                  {nonLinearValues[0]}
                </div>
                <div className="example-val" id="upper-value">
                  {nonLinearValues[1]}
                </div>
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Color Scheme"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div>
        <div class="mb-4">
            <h6 class="mb-2 text-sm">اصلی</h6>
            <div class="primary-range" id="rangeslider_basic"></div> 
        </div>

        <div class="mb-4">
            <h6 class="mb-2 text-sm">موفق</h6>
            <div class="success-range" id="rangeslider_basic"></div> 
        </div>

        <div class="mb-4">
            <h6 class="mb-2 text-sm">اطلاعات</h6>
            <div class="info-range" id="rangeslider_basic"></div> 
        </div>

        <div class="mb-4">
            <h6 class="mb-2 text-sm">هشدار</h6>
            <div class="warning-range" id="rangeslider_basic"></div> 
        </div>

        <div>
            <h6 class="mb-2 text-sm">خطر</h6>
            <div class="danger-range" id="rangeslider_basic"></div> 
        </div>
    </div>
    `}
            >
              <div className="mb-4">
                <h6 className="mb-2 text-sm">اصلی</h6>
                <NoUiSlider className="primary-range rangeslider_basic" options={BASIC_OPTIONS} />
              </div>
              <div className="mb-4">
                <h6 className="mb-2 text-sm">موفق</h6>
                <NoUiSlider className="success-range rangeslider_basic" options={BASIC_OPTIONS} />
              </div>
              <div className="mb-4">
                <h6 className="mb-2 text-sm">اطلاعات</h6>
                <NoUiSlider className="info-range rangeslider_basic" options={BASIC_OPTIONS} />
              </div>
              <div className="mb-4">
                <h6 className="mb-2 text-sm">هشدار</h6>
                <NoUiSlider className="warning-range rangeslider_basic" options={BASIC_OPTIONS} />
              </div>
              <div>
                <h6 className="mb-2 text-sm">خطر</h6>
                <NoUiSlider className="danger-range rangeslider_basic" options={BASIC_OPTIONS} />
              </div>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Locking Sliders Together"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div>
        <div class="slider" id="slider1"></div>
        <span class="example-val mt-1" id="slider1-span"></span> 
        <div class="slider" id="slider2"></div>
        <span class="example-val mt-1" id="slider2-span"></span> 
        <button id="lockbutton" class="btn bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:text-white mt-4">Lock</button>
    </div> 
    `}
            >
              <NoUiSlider
                className="slider"
                id="slider1"
                options={lockingOptions(60)}
                onCreate={bindLockingSlider(0)}
              />
              <span className="example-val mt-1" id="slider1-span">
                {lockingValues[0]}
              </span>
              <NoUiSlider
                className="slider"
                id="slider2"
                options={lockingOptions(80)}
                onCreate={bindLockingSlider(1)}
              />
              <span className="example-val mt-1" id="slider2-span">
                {lockingValues[1]}
              </span>{" "}
              <button
                id="lockbutton"
                className="btn bg-primary border border-primary text-white text-center hover:bg-primary-900 hover:text-white mt-4"
                type="button"
                aria-pressed={locked}
                onClick={() => setLocked((value) => !value)}
              >
                {locked ? "Unlock" : "Lock"}
              </button>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Tooltip"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="slider mt-13" id="slider-merging-tooltips"></div>  
    `}
            >
              <NoUiSlider
                className="slider mt-13"
                id="slider-merging-tooltips"
                options={MERGING_TOOLTIPS_OPTIONS}
                onCreate={(slider) => mergeTooltips(slider, 5, " - ")}
              />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Soft Limits"
              titleAs="h5"
              titleClassName=""
              cardClassName="col-span-12 pb-10 mb-6"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="slider mb-2" id="soft"></div>   
    `}
            >
              <NoUiSlider className="slider mb-2" id="soft" options={SOFT_OPTIONS} onCreate={keepWithinSoftLimits} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Color Picker"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              contentClassName="flex items-center justify-center gap-8"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div class="flex items-center gap-8">
        <div> 
            <div class="sliders" id="red"></div>
            <div class="sliders" id="green"></div>
            <div class="sliders" id="blue"></div>
        </div> 
        <div id="result"></div>
    </div> 
    `}
            >
              <div>
                <NoUiSlider className="sliders" id="red" options={COLOR_OPTIONS} onCreate={bindColorSlider(0)} />
                <NoUiSlider className="sliders" id="green" options={COLOR_OPTIONS} onCreate={bindColorSlider(1)} />
                <NoUiSlider className="sliders" id="blue" options={COLOR_OPTIONS} onCreate={bindColorSlider(2)} />
              </div>
              <div id="result" style={{ background: rgb, color: rgb }} />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Multi Range"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div id="slider-vertical" class="mx-auto"></div>
    `}
            >
              <NoUiSlider
                id="slider-vertical"
                className="mx-auto"
                style={VERTICAL_STYLE}
                options={MULTI_RANGE_OPTIONS}
              />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Vertical Range"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div id="slider-connect-upper" class="mx-auto"></div>
    `}
            >
              <NoUiSlider
                id="slider-connect-upper"
                className="mx-auto"
                style={VERTICAL_STYLE}
                options={CONNECT_UPPER_OPTIONS}
              />
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Vertical Tooltip"
              titleAs="h5"
              titleClassName=""
              cardClassName="lg:col-span-6 col-span-12"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
    <div id="slider-vertical-tooltip" class="mx-auto"></div>
    `}
            >
              <NoUiSlider
                id="slider-vertical-tooltip"
                className="mx-auto"
                style={VERTICAL_STYLE}
                options={VERTICAL_TOOLTIP_OPTIONS}
              />
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default UiRangeslider;
