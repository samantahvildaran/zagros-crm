import { useState, type MouseEvent } from "react";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import PreviewCodeToggle from "../../../components/preview-code-toggle/PreviewCodeToggle";

const DELETE_USER = {
  title: "Delete user?",
  message: "This action cannot be undone. The user will be permanently removed.",
};

const TablesBasic = () => {
  // Delete actions ask first, then remove the row.
  const [removedRows, setRemovedRows] = useState<ReadonlySet<string>>(() => new Set());
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const askDelete = (event: MouseEvent, row: string) => {
    event.preventDefault();
    setDeleteRequest({ ...DELETE_USER, onConfirm: () => setRemovedRows((current) => new Set(current).add(row)) });
  };

  return (
    <>
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="p-3 lg:py-6 lg:px-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 lg:mb-6">
            <h1 className="text-gray-900 text-xl font-bold mb-0">جدول‌های پایه</h1>
          </div>
          {/* Start grid */}
          <div className="grid grid-cols-12 gap-6">
            <PreviewCodeToggle
              title="Basic Example"
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead class="border border-border-color">
				<tr>
					<th class="px-4 py-2 bg-light text-dark text-start">نام</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">ایمیل</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">وضعیت</th> 
				</tr>
			</thead>
			<tbody class="border border-border-color">
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-18.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Mary</span>
					</td> 
					<td class="px-4 py-3 text-start">john@example.com</td>
					<td class="px-4 py-3 text-start">
						<span class="badge rounded-lg text-sm font-medium bg-success-50 text-success border border-success">فعال</span>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-10.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Moe</span>
					</td> 
					<td class="px-4 py-3 text-start">mary@example.com</td>
					<td class="px-4 py-3 text-start">
						<span class="badge rounded-lg text-sm font-medium bg-success-50 text-success border border-success">فعال</span>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-03.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Dooley</span>
					</td> 
					<td class="px-4 py-3 text-start">july@example.com</td>
					<td class="px-4 py-3 text-start">
						<span class="badge rounded-lg text-sm font-medium bg-danger-50 text-danger border border-danger">غیرفعال</span>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead className="border border-border-color">
                  <tr>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      ایمیل
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-border-color">
                  <tr className="border-b border-border-color">
                    <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                      <span className="relative flex shrink-0">
                        <ImageWithBasePath
                          className="w-8 h-8 border border-border-color rounded-full"
                          src="assets/img/avatar/avatar-18.jpg"
                          alt="avatar"
                        />{" "}
                        <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                      </span>{" "}
                      <span className="text-dark">Mary</span>
                    </td>
                    <td className="px-4 py-3 text-start">john@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <span className="badge rounded-lg text-sm font-medium bg-success-50 text-success border border-success">
                        فعال
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-border-color">
                    <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                      <span className="relative flex shrink-0">
                        <ImageWithBasePath
                          className="w-8 h-8 border border-border-color rounded-full"
                          src="assets/img/avatar/avatar-10.jpg"
                          alt="avatar"
                        />{" "}
                        <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                      </span>{" "}
                      <span className="text-dark">Moe</span>
                    </td>
                    <td className="px-4 py-3 text-start">mary@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <span className="badge rounded-lg text-sm font-medium bg-success-50 text-success border border-success">
                        فعال
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-border-color">
                    <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                      <span className="relative flex shrink-0">
                        <ImageWithBasePath
                          className="w-8 h-8 border border-border-color rounded-full"
                          src="assets/img/avatar/avatar-03.jpg"
                          alt="avatar"
                        />{" "}
                        <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                      </span>{" "}
                      <span className="text-dark">Dooley</span>
                    </td>
                    <td className="px-4 py-3 text-start">july@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <span className="badge rounded-lg text-sm font-medium bg-danger-50 text-danger border border-danger">
                        غیرفعال
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Dark Table"
              titleAs="h3"
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead class="border border-border-color">
				<tr class="bg-dark text-white">
					<th class="px-4 py-2 text-start">نام</th> 
					<th class="px-4 py-2 text-start">ایمیل</th> 
					<th class="px-4 py-2 text-start">عملیات</th> 
				</tr>
			</thead>
			<tbody class="border border-border-color">
				<tr class="border-b border-border-color bg-dark text-white">
					<td class="inline-flex  w-full items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-18.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-white">Mary</span>
					</td> 
					<td class="px-4 py-3 text-start">john@example.com</td>
					<td class="px-4 py-3 text-start">
						<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
							<button type="button" class="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
								<i class="icon-ellipsis-vertical"></i>
							</button>

							<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
								<div class="p-2 space-y-1">
									<a class="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-eye text-gray-900 me-2"></i>مشاهده جزئیات
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-pencil-line me-2"></i>ویرایش
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-trash-2 text-gray-900 me-2"></i>حذف
									</a>
								</div>
							</div>
						</div>
					</td>
				</tr> 
				<tr class="border-b border-border-color bg-dark text-white">
					<td class="inline-flex items-center w-full gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-10.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-white">Moe</span>
					</td> 
					<td class="px-4 py-3 text-white">mary@example.com</td>
					<td class="px-4 py-3 text-white">
						<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
							<button type="button" class="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
								<i class="icon-ellipsis-vertical"></i>
							</button>

							<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
								<div class="p-2 space-y-1">
									<a class="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-eye text-gray-900 me-2"></i>مشاهده جزئیات
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-pencil-line me-2"></i>ویرایش
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-trash-2 text-gray-900 me-2"></i>حذف
									</a>
								</div>
							</div>
						</div>
					</td>
				</tr> 
				<tr class="border-b border-border-color bg-dark text-white">
					<td class="inline-flex items-center w-full gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-03.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-white">Dooley</span>
					</td> 
					<td class="px-4 py-3 text-white">july@example.com</td>
					<td class="px-4 py-3 text-white">
						<div class="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
							<button type="button" class="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white" aria-haspopup="menu" aria-expanded="false" aria-label="منوی کشویی">
								<i class="icon-ellipsis-vertical"></i>
							</button> 
							<div class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1" role="menu" aria-orientation="vertical">
								<div class="p-2 space-y-1">
									<a class="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-eye text-gray-900 me-2"></i>مشاهده جزئیات
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-pencil-line me-2"></i>ویرایش
									</a>
									<a class="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50" href="#">
										<i class="icon-trash-2 text-gray-900 me-2"></i>حذف
									</a>
								</div>
							</div>
						</div>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead className="border border-border-color">
                  <tr className="bg-dark text-white">
                    <th className="px-4 py-2 text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 text-start" scope="col">
                      ایمیل
                    </th>
                    <th className="px-4 py-2 text-start" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-border-color">
                  {!removedRows.has("dark-1") && (
                    <tr className="border-b border-border-color bg-dark text-white">
                      <td className="inline-flex  w-full items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-18.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-white">Mary</span>
                      </td>
                      <td className="px-4 py-3 text-start">john@example.com</td>
                      <td className="px-4 py-3 text-start">
                        <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                          <button
                            type="button"
                            className="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label="منوی کشویی"
                          >
                            <i className="icon-ellipsis-vertical" />
                          </button>
                          <div
                            className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <div className="p-2 space-y-1">
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-eye me-2" />
                                {"View Details "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-pencil-line me-2" />
                                {"Edit "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                                onClick={(event) => askDelete(event, "dark-1")}
                              >
                                <i className="icon-trash-2 me-2" />
                                {"Delete "}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("dark-2") && (
                    <tr className="border-b border-border-color bg-dark text-white">
                      <td className="inline-flex items-center w-full gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-10.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-white">Moe</span>
                      </td>
                      <td className="px-4 py-3 text-white">mary@example.com</td>
                      <td className="px-4 py-3 text-white">
                        <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                          <button
                            type="button"
                            className="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label="منوی کشویی"
                          >
                            <i className="icon-ellipsis-vertical" />
                          </button>
                          <div
                            className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <div className="p-2 space-y-1">
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-eye me-2" />
                                {"View Details "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-pencil-line me-2" />
                                {"Edit "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                                onClick={(event) => askDelete(event, "dark-2")}
                              >
                                <i className="icon-trash-2 me-2" />
                                {"Delete "}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("dark-3") && (
                    <tr className="border-b border-border-color bg-dark text-white">
                      <td className="inline-flex items-center w-full gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-03.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-white">Dooley</span>
                      </td>
                      <td className="px-4 py-3 text-white">july@example.com</td>
                      <td className="px-4 py-3 text-white">
                        <div className="hs-dropdown [--placement:bottom-right] [--auto-close:inside] relative inline-flex">
                          <button
                            type="button"
                            className="hs-dropdown-toggle cursor-pointer size-8 rounded-full inline-flex items-center justify-center text-sm font-normal border border-border-color bg-white text-gray-800 hover:bg-white focus:outline-hidden focus:white"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label="منوی کشویی"
                          >
                            <i className="icon-ellipsis-vertical" />
                          </button>
                          <div
                            className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-50 bg-white border border-border-color rounded-lg mt-2 z-1"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <div className="p-2 space-y-1">
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-eye me-2" />
                                {"View Details "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                              >
                                <i className="icon-pencil-line me-2" />
                                {"Edit "}
                              </Link>{" "}
                              <Link
                                className="flex items-center px-4 py-1.75 rounded-lg text-sm text-default hover:bg-light hover:text-primary focus:outline-hidden focus:bg-white hover:bg-primary-50"
                                to="#"
                                onClick={(event) => askDelete(event, "dark-3")}
                              >
                                <i className="icon-trash-2 me-2" />
                                {"Delete "}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Bordered Table"
              titleAs="h4"
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead class="border border-border-color">
				<tr>
					<th class="px-4 py-2 bg-light text-dark text-start">نام</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">ایمیل</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">عملیات</th> 
				</tr>
			</thead>
			<tbody class="border border-border-color">
				<tr class="border border-border-color">
					<td class="border border-border-color px-4 py-3 text-start">John</td> 
					<td class="border border-border-color px-4 py-3 text-start">john@example.com</td>
					<td class="border border-border-color px-4 py-3 text-start">
						<button type="button" class="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark">مشاهده</button>
					</td>
				</tr> 
				<tr class="border border-border-color">
					<td class="border border-border-color px-4 py-3 text-start">Mary</td> 
					<td class="border border-border-color px-4 py-3 text-start">mary@example.com</td>
					<td class="border border-border-color px-4 py-3 text-start">
						<button type="button" class="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark">مشاهده</button>
					</td>
				</tr> 
				<tr class="border border-border-color">
					<td class="border border-border-color px-4 py-3 text-start">July</td> 
					<td class="border border-border-color px-4 py-3 text-start">july@example.com</td>
					<td class="border border-border-color px-4 py-3 text-start">
						<button type="button" class="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark">مشاهده</button>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead className="border border-border-color">
                  <tr>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      ایمیل
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-border-color">
                  <tr className="border border-border-color">
                    <td className="border border-border-color px-4 py-3 text-start">John</td>
                    <td className="border border-border-color px-4 py-3 text-start">john@example.com</td>
                    <td className="border border-border-color px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark"
                      >
                        مشاهده
                      </button>
                    </td>
                  </tr>
                  <tr className="border border-border-color">
                    <td className="border border-border-color px-4 py-3 text-start">Mary</td>
                    <td className="border border-border-color px-4 py-3 text-start">mary@example.com</td>
                    <td className="border border-border-color px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark"
                      >
                        مشاهده
                      </button>
                    </td>
                  </tr>
                  <tr className="border border-border-color">
                    <td className="border border-border-color px-4 py-3 text-start">July</td>
                    <td className="border border-border-color px-4 py-3 text-start">july@example.com</td>
                    <td className="border border-border-color px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small bg-light border border-border-color text-dark text-center hover:bg-light-800 hover:text-dark"
                      >
                        مشاهده
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Striped Rows"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead>
				<tr>
					<th class="px-4 py-2 bg-light text-dark text-start">نام</th>
					<th class="px-4 py-2 bg-light text-dark text-start">نام خانوادگی</th>
					<th class="px-4 py-2 bg-light text-dark text-start">عملیات</th> 
				</tr>
			</thead>
			<tbody>
				<tr class="bg-light">
					<td class="px-4 py-3 text-start">John</td> 
					<td class="px-4 py-3 text-start">john@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"><i class="icon icon-download"></i>موفق</button>
					</td>
				</tr> 
				<tr>    
					<td class="px-4 py-3 text-start">Mary</td> 
					<td class="px-4 py-3 text-start">mary@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"><i class="icon icon-download"></i>موفق</button>
					</td>
				</tr> 
				<tr  class="bg-light">
					<td class="px-4 py-3 text-start">July</td> 
					<td class="px-4 py-3 text-start">july@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"><i class="icon icon-download"></i>موفق</button>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead>
                  <tr>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Lastname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-light">
                    <td className="px-4 py-3 text-start">John</td>
                    <td className="px-4 py-3 text-start">john@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"
                      >
                        <i className="icon icon-download" />
                        موفق
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-start">Mary</td>
                    <td className="px-4 py-3 text-start">mary@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"
                      >
                        <i className="icon icon-download" />
                        موفق
                      </button>
                    </td>
                  </tr>
                  <tr className="bg-light">
                    <td className="px-4 py-3 text-start">July</td>
                    <td className="px-4 py-3 text-start">july@example.com</td>
                    <td className="px-4 py-3 text-start">
                      <button
                        type="button"
                        className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-success border border-success text-white text-center hover:bg-success-800 hover:text-white"
                      >
                        <i className="icon icon-download" />
                        موفق
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Actions Tables"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead class="border border-border-color">
				<tr>
					<th class="px-4 py-2 bg-light text-dark text-start">نام</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">ایمیل</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">عملیات</th> 
				</tr>
			</thead>
			<tbody class="border border-border-color">
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-18.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Mary</span>
					</td> 
					<td class="px-4 py-3 text-start">john@example.com</td>
					<td class="px-4 py-3 text-start flex gap-2">
						<button type="button" class="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"><i class="icon icon-square-pen"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"><i class="icon icon-download"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"><i class="icon icon-trash-2"></i></button>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-10.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Moe</span>
					</td> 
					<td class="px-4 py-3 text-start">mary@example.com</td>
					<td class="px-4 py-3 text-start flex gap-2">
						<button type="button" class="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"><i class="icon icon-square-pen"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"><i class="icon icon-download"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"><i class="icon icon-trash-2"></i></button>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-03.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Dooley</span>
					</td> 
					<td class="px-4 py-3 text-start">july@example.com</td>
					<td class="px-4 py-3 text-start flex gap-2">
						<button type="button" class="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"><i class="icon icon-square-pen"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"><i class="icon icon-download"></i></button>
						<button type="button" class="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"><i class="icon icon-trash-2"></i></button>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead className="border border-border-color">
                  <tr>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      ایمیل
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-border-color">
                  {!removedRows.has("actions-1") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-18.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Mary</span>
                      </td>
                      <td className="px-4 py-3 text-start">john@example.com</td>
                      <td className="px-4 py-3 text-start flex gap-2">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"
                          aria-label="ویرایش"
                        >
                          <i className="icon icon-square-pen" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"
                          aria-label="دانلود"
                        >
                          <i className="icon icon-download" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"
                          onClick={(event) => askDelete(event, "actions-1")}
                          aria-label="حذف"
                        >
                          <i className="icon icon-trash-2" />
                        </button>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("actions-2") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-10.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Moe</span>
                      </td>
                      <td className="px-4 py-3 text-start">mary@example.com</td>
                      <td className="px-4 py-3 text-start flex gap-2">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"
                          aria-label="ویرایش"
                        >
                          <i className="icon icon-square-pen" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"
                          aria-label="دانلود"
                        >
                          <i className="icon icon-download" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"
                          onClick={(event) => askDelete(event, "actions-2")}
                          aria-label="حذف"
                        >
                          <i className="icon icon-trash-2" />
                        </button>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("actions-3") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-03.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Dooley</span>
                      </td>
                      <td className="px-4 py-3 text-start">july@example.com</td>
                      <td className="px-4 py-3 text-start flex gap-2">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-primary-100 border border-primary text-primary text-center hover:bg-primary-200 rounded-full"
                          aria-label="ویرایش"
                        >
                          <i className="icon icon-square-pen" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-success-100 border border-success text-success text-center hover:bg-success-200 rounded-full"
                          aria-label="دانلود"
                        >
                          <i className="icon icon-download" />
                        </button>{" "}
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center bg-danger-100 border border-danger text-danger text-center hover:bg-danger-200 rounded-full"
                          onClick={(event) => askDelete(event, "actions-3")}
                          aria-label="حذف"
                        >
                          <i className="icon icon-trash-2" />
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
            <PreviewCodeToggle
              title="Button Tables"
              titleAs="h5"
              titleClassName=""
              buttonSize="sm"
              cardClassName="sm:col-span-6 col-span-12"
              contentClassName="overflow-auto"
              codeMaxHeightClassName="max-h-[250px]"
              code={`
	<div class="overflow-auto">
		<table class="table-auto mb-0 w-full">
			<thead class="border border-border-color">
				<tr>
					<th class="px-4 py-2 bg-light text-dark text-start">نام</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">ایمیل</th> 
					<th class="px-4 py-2 bg-light text-dark text-start">عملیات</th> 
				</tr>
			</thead>
			<tbody class="border border-border-color">
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-18.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Mary</span>
					</td> 
					<td class="px-4 py-3 text-start">john@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"><i class="icon icon-trash-2"></i>حذف</button>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-10.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Moe</span>
					</td> 
					<td class="px-4 py-3 text-start">mary@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"><i class="icon icon-trash-2"></i>حذف</button>
					</td>
				</tr> 
				<tr class="border-b border-border-color">
					<td class="inline-flex items-center gap-2 px-4 py-3 text-start">
						<span class="relative flex shrink-0">
							<img class="w-8 h-8 border border-border-color rounded-full" src="assets/img/avatar/avatar-03.jpg" alt="avatar">
							<span class="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full"></span>
						</span>
						<span class="text-dark">Dooley</span>
					</td> 
					<td class="px-4 py-3 text-start">july@example.com</td>
					<td class="px-4 py-3 text-start">
						<button type="button" class="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"><i class="icon icon-trash-2"></i>حذف</button>
					</td>
				</tr> 
			</tbody>
		</table>
	</div>
	`}
            >
              <table className="table-auto mb-0 w-full">
                <thead className="border border-border-color">
                  <tr>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      Firstname
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      ایمیل
                    </th>
                    <th className="px-4 py-2 bg-light text-dark text-start" scope="col">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="border border-border-color">
                  {!removedRows.has("button-1") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-18.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Mary</span>
                      </td>
                      <td className="px-4 py-3 text-start">john@example.com</td>
                      <td className="px-4 py-3 text-start">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"
                          onClick={(event) => askDelete(event, "button-1")}
                        >
                          <i className="icon icon-trash-2" />
                          حذف
                        </button>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("button-2") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-10.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Moe</span>
                      </td>
                      <td className="px-4 py-3 text-start">mary@example.com</td>
                      <td className="px-4 py-3 text-start">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"
                          onClick={(event) => askDelete(event, "button-2")}
                        >
                          <i className="icon icon-trash-2" />
                          حذف
                        </button>
                      </td>
                    </tr>
                  )}
                  {!removedRows.has("button-3") && (
                    <tr className="border-b border-border-color">
                      <td className="inline-flex items-center gap-2 px-4 py-3 text-start">
                        <span className="relative flex shrink-0">
                          <ImageWithBasePath
                            className="w-8 h-8 border border-border-color rounded-full"
                            src="assets/img/avatar/avatar-03.jpg"
                            alt="avatar"
                          />{" "}
                          <span className="bottom-0 end-0.5 absolute  size-2 bg-success border border-white rounded-full" />
                        </span>{" "}
                        <span className="text-dark">Dooley</span>
                      </td>
                      <td className="px-4 py-3 text-start">july@example.com</td>
                      <td className="px-4 py-3 text-start">
                        <button
                          type="button"
                          className="btn-small flex items-center justify-center gap-1.5 cursor-pointer bg-danger border border-danger text-white text-center hover:bg-danger-800 hover:text-white"
                          onClick={(event) => askDelete(event, "button-3")}
                        >
                          <i className="icon icon-trash-2" />
                          حذف
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </PreviewCodeToggle>
            {/* end card */}
          </div>
          {/* End grid */}
        </div>
      </main>
    </>
  );
};

export default TablesBasic;
