import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import WizardSteps from "../../../components/wizard/WizardSteps";
import { useWizard } from "../../../hooks/useWizard";
import { all_routes } from "../../../routes/all_routes";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const SERVICE_TYPE_OPTIONS = toOptions(["Flight", "Hotel", "Package"]);
const PAYMENT_METHOD_OPTIONS = toOptions([
  "Credit Card",
  "Bank Transfer",
  "Corporate Account",
]);

const BookingAdd = () => {
  const navigate = useNavigate();
  const [guestName, setGuestName] = useState("");
  const [serviceType, setServiceType] = useState("Flight");
  const [reference, setReference] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [billingName, setBillingName] = useState("");
  const wizard = useWizard(3, () => navigate(all_routes.bookingsList));

  return (
    <>
    <Breadcrumb title="Add Booking"/>
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.bookingsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Booking</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] text-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>
        {/* ============ Step Indicator ============ */}
        <WizardSteps wizard={wizard} labels={["Booking Info", "Payment", "Confirm"]} />
        {/* ============ Step 1: Booking Info ============ */}
        <div className={wizard.step === 1 ? "" : "hidden"}>
          <div className="surface-card p-5 lg:p-6 space-y-5">
            <h2 className="font-display font-bold text-[14px]">
              Booking Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Guest Name <span className="text-danger-500">*</span>
                </label>
                <input
                  type="text"
                  id="bookingGuestName"
                  value={guestName}
                  onChange={(event) => setGuestName(event.target.value)}
                  placeholder="Full name"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Service Type
                </label>
                <Select

                  inputId="bookingServiceType"

                  options={SERVICE_TYPE_OPTIONS}

                  value={serviceType}

                  onChange={(value) => setServiceType(value ?? "Flight")}

                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  مرجع
                </label>
                <input
                  type="text"
                  id="bookingReference"
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  placeholder="Flight/Hotel reference"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  مبلغ (ریال)
                </label>
                <AmountInput
                  id="bookingAmount"
                  value={amount}
                  onValueChange={(rawValue) => setAmount(rawValue)}
                  placeholder="$0.00"
                  className="w-full field-control"
                />
              </div>
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Special Requests
              </label>
              <textarea
                id="bookingRequests"
                rows={3}
                placeholder="Dietary needs, seating preference, etc.…"
                className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                defaultValue={""}
              />
            </div>
          </div>
        </div>
        {/* ============ Step 2: Payment ============ */}
        <div className={wizard.step === 2 ? "" : "hidden"}>
          <div className="surface-card p-5 lg:p-6 space-y-5">
            <h2 className="font-display font-bold text-[14px]">
              Payment Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  روش پرداخت
                </label>
                <Select

                  inputId="bookingPaymentMethod"

                  options={PAYMENT_METHOD_OPTIONS}

                  value={paymentMethod}

                  onChange={(value) => setPaymentMethod(value ?? "Credit Card")}

                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Billing Name
                </label>
                <input
                  type="text"
                  id="bookingBillingName"
                  value={billingName}
                  onChange={(event) => setBillingName(event.target.value)}
                  placeholder="Name on card/account"
                  className="w-full field-control"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Card / Account Number
                </label>
                <input
                  type="text"
                  id="bookingPaymentRef"
                  placeholder="•••• •••• •••• 4242"
                  className="w-full field-control"
                />
              </div>
            </div>
            <label className="flex items-start gap-2.5 text-[12.5px]">
              <input
                type="checkbox"
                id="bookingSendReceipt"
                defaultChecked
                className="size-4 rounded mt-0.5 accent-primary"
              />
              <span>
                Email a receipt to the guest once payment is confirmed.
              </span>
            </label>
          </div>
        </div>
        {/* ============ Step 3: Confirm ============ */}
        <div className={wizard.step === 3 ? "" : "hidden"}>
          <div className="surface-card p-5 lg:p-6">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Review &amp; Confirm
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
                  Booking Information
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">

                  {[
                    ["Guest Name", guestName],
                    ["Service Type", serviceType],
                    ["Reference", reference],
                    ["Amount", amount || "$0.00"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-tertiary">{label}</p>
                      <p className="font-semibold">{value || "—"}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-color-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
                  پرداخت
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">

                  {[
                    ["Payment Method", paymentMethod],
                    ["Billing Name", billingName],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-tertiary">{label}</p>
                      <p className="font-semibold">{value || "—"}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.bookingsList}
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
            >
              انصراف
            </Link>
            <button
              type="button"
              className={`btn btn-outline !text-[12.5px]${wizard.isFirst ? " hidden" : ""}`}
              onClick={wizard.back}
            >
              <i className="icon-arrow-left text-[13px]" />
              بازگشت
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={wizard.next}
            >
              {wizard.isLast ? (
                <>
                  <i className="icon-check text-[13px]" />
                  Confirm Booking
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingAdd;
