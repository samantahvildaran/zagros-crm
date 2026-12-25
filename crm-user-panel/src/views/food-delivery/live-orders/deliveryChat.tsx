import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

const DeliveryChat = () => {
  return (
    <>
      <Breadcrumb title="گفتگو" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.deliveryChat}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Chat with Rider
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Carlos M. · Order #8821
            </p>
          </div>
        </div>
        <div className="surface-card p-5 space-y-4">
          <div className="flex items-start gap-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-05.jpg"
              className="size-7 rounded-full shrink-0"
              alt="Carlos M. profile photo"
            />
            <div className="max-w-[75%] rounded-xl rounded-tl-sm px-3.5 py-2.5 u-background-surface-sunken">
              <p className="text-[12.5px]">
                Hi, I'm outside the building. Which unit?
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 justify-end">
            <div className="max-w-[75%] rounded-xl rounded-tr-sm px-3.5 py-2.5 u-background-color-primary-600_color-fff">
              <p className="text-[12.5px]">Unit 4B, I'll come down!</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="پیام خود را بنویسید…"
            className="flex-1 py-2 px-3 rounded-full text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
          />
          <button
            type="button"
            className="btn btn-primary !text-[12px] !py-2"
            aria-label="ارسال"
          >
            <i className="icon-send text-[13px]" />
          </button>
        </div>
      </main>
    </>
  );
};

export default DeliveryChat;
