import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { CARD_REQUESTS, type CardRequest } from "./cardRequestsData";
import { RequestCardModal } from "./cardGalleryModal";

const CardRequests = () => {
  const [requests, setRequests] = useState<CardRequest[]>(CARD_REQUESTS);
  const [requestCardOpen, setRequestCardOpen] = useState(false);

  const approve = (id: string) =>
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              status: "approved",
              title: request.title.replace(/requested a corporate card/, "· card issued"),
              subtitle: "Approved just now · Ready for pickup",
            }
          : request,
      ),
    );

  const deny = (id: string) => setRequests((current) => current.filter((request) => request.id !== id));

  return (
    <>
      <Breadcrumb title="Card Requests" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.cardGallery} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Card Requests</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">New card issuance requests</p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setRequestCardOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Request New Card
          </button>
        </div>
        <div className="space-y-3">
          {requests.map((request) => (
            <div
              key={request.id}
              className={`surface-card p-4 flex items-center justify-between${
                request.status === "pending" ? " u-border-color-color-warning-200" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageWithBasePath src={request.avatarSrc} className="size-9 rounded-full" alt={request.avatarAlt} />
                <div>
                  <p className="text-[12.5px] font-semibold">{request.title}</p>
                  <p className="text-[11px] text-tertiary">{request.subtitle}</p>
                </div>
              </div>
              {request.status === "pending" ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="icon-chip is-success size-8"
                    aria-label="Confirm"
                    onClick={() => approve(request.id)}
                  >
                    <i className="icon-check text-[13px]" />
                  </button>
                  <button
                    type="button"
                    className="icon-chip is-danger size-8"
                    aria-label="بستن"
                    onClick={() => deny(request.id)}
                  >
                    <i className="icon-x text-[13px]" />
                  </button>
                </div>
              ) : (
                <span className="badge-soft badge-success">تأییدشده</span>
              )}
            </div>
          ))}
        </div>
      </main>

      <RequestCardModal open={requestCardOpen} onClose={() => setRequestCardOpen(false)} />
    </>
  );
};

export default CardRequests;
