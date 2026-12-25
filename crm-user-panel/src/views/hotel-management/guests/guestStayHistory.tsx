import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import {
  GuestDocumentsModal,
  GuestLoyaltyModal,
  GuestPreferencesModal,
} from "./guestsModal";
import { stayHistoryData } from './guestStayHistoryData';

type Overlay = "preferences" | "loyalty" | "documents" | null;

const GuestStayHistory = () => {
  const [overlay, setOverlay] = useState<Overlay>(null);

  return (
    <>
    <Breadcrumb title="Stay History" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to={all_routes.guestDirectory} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]"></i>
          </Link>
          <ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-11 rounded-full" alt="Renee Foster profile photo" />
          <div>
            <h1 className="font-display font-bold text-[19px]">Renee Foster</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">8 stays &middot; Gold member since 2023</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setOverlay("preferences")}>
            <i className="icon-heart-pulse text-[13px]"></i>Preferences
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setOverlay("loyalty")}>
            <i className="icon-gift text-[13px]"></i>Loyalty
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setOverlay("documents")}>
            <i className="icon-folder text-[13px]"></i>اسناد
          </button>
        </div>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">Room</th>
                <th scope="col">Check-in</th>
                <th scope="col">Check-out</th>
                <th scope="col">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {stayHistoryData.map((stay, index) => (
                <tr key={index}>
                  <td className="font-semibold">{stay.room}</td>
                  <td className="u-color-text-tertiary">{stay.checkIn}</td>
                  <td className="u-color-text-tertiary">{stay.checkOut}</td>
                  <td>{stay.totalSpent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
    <GuestPreferencesModal
      open={overlay === "preferences"}
      onClose={() => setOverlay(null)}
    />
    <GuestLoyaltyModal
      open={overlay === "loyalty"}
      onClose={() => setOverlay(null)}
    />
    <GuestDocumentsModal
      open={overlay === "documents"}
      onClose={() => setOverlay(null)}
    />
    </>
  );
};

export default GuestStayHistory;
