import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";

const SharedItineraries = () => {
  return (
    <>
      <Breadcrumb title="Shared Itineraries" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.itineraryDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Shared Itineraries
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                London Business Itinerary · Manage collaborator access
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-user-plus text-[13px]" />
            Invite Collaborator
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                People With Access
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <img
                    src="assets/img/avatar/avatar-04.jpg"
                    className="size-9 rounded-full"
                    alt="Renee Foster profile photo"
                  />
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Renee Foster</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      renee.foster@example.com
                    </p>
                  </div>
                  <span className="badge-soft badge-primary">مالک</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-9 rounded-full"
                    alt="Marcus Lee profile photo"
                  />
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Marcus Lee</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      marcus.lee@example.com
                    </p>
                  </div>
                  <Select
                    inputId="shared1"
                    options={[
                      { value: "Can view", label: "Can view" },
                      { value: "Can edit", label: "Can edit" },
                    ]}
                    defaultValue="Can view"
                  />
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="بستن"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <img
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-9 rounded-full"
                    alt="Priya Nair profile photo"
                  />
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Priya Nair</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      priya.nair@example.com
                    </p>
                  </div>
                  <Select
                    inputId="shared2"
                    options={[
                      { value: "Can view", label: "Can view" },
                      { value: "Can edit", label: "Can edit" },
                    ]}
                    defaultValue="Can edit"
                  />
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="بستن"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Pending Invitations
              </h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-warning-50_border-1px-solid-color-warning-2">
                <span className="grid place-items-center size-9 rounded-full u-background-color-warning-100_color-color-warning-600">
                  <i className="icon-mail text-[16px]" />
                </span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-semibold">
                    david.kim@example.com
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    Invited 2 days ago · Can view
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost !text-[12px] !py-1.5"
                >
                  Resend
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Share Link
              </h2>
              <div className="flex items-center gap-2 p-2.5 rounded-lg mb-3 u-background-surface-sunken">
                <i className="icon-link-2 text-[13px] u-color-text-tertiary" />
                <span className="text-[11.5px] flex-1 truncate u-color-text-tertiary">
                  app.dreamsadmin.com/it/8821x
                </span>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="Copy"
                >
                  <i className="icon-copy text-[12px]" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium">
                  Anyone with the link can view
                </span>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Access Log
              </h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-info" />
                  <p className="text-[12px] font-semibold">Priya Nair viewed</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    2 hours ago
                  </p>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12px] font-semibold">Marcus Lee added</p>
                  <p className="text-[11px] u-color-text-tertiary">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default SharedItineraries;
