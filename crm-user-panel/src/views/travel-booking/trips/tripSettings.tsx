import { Link } from "react-router-dom"
import { all_routes } from "../../../routes/all_routes"


const TripSettings = () => {
  return (
    <>
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link to={all_routes.tripDetails} className="header-icon-btn" aria-label="بازگشت">
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">Trip Settings</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        London Business Trip
      </p>
    </div>
  </div>
  <div className="surface-card p-5">
    <h2 className="font-display font-bold text-[14px] mb-4">
      Sharing &amp; Permissions
    </h2>
    <div className="space-y-3.5">
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px] font-medium">
          Allow travelers to edit itinerary
        </span>
        <label className="toggle-switch">
          <input type="checkbox" defaultChecked />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px] font-medium">
          Make trip visible to team
        </span>
        <label className="toggle-switch">
          <input type="checkbox" />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>
    </div>
  </div>
  <div className="surface-card p-5">
    <h2 className="font-display font-bold text-[14px] mb-4">اعلان‌ها</h2>
    <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
      <span className="text-[12.5px] font-medium">
        Send flight status alerts to travelers
      </span>
      <label className="toggle-switch">
        <input type="checkbox" defaultChecked />
        <span className="toggle-track" />
        <span className="toggle-thumb" />
      </label>
    </div>
  </div>
  <div className="flex items-center justify-end gap-2 pt-2">
    <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto">
      انصراف
    </button>
    <button type="button" className="btn btn-primary !text-[12.5px]">
      <i className="icon-check text-[13px]" />
      ذخیره تنظیمات
    </button>
  </div>
</main>

    </>
  )
}

export default TripSettings