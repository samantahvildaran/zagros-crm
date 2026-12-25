import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  trainingContent,
  trainingContents,
  trainingMedia,
  trainingOptions,
  type TrainingContent,
  type TrainingSyllabus,
  type TrainingLevel,
} from "../../../core/api/trainingApi";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

function TrainingMedia({ id, kind }: { id: string; kind: "image" | "video" }) {
  const [source, setSource] = useState<{
    id: string;
    url: string;
    error: string;
  } | null>(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let url = "";
    trainingMedia(id, controller.signal)
      .then((blob) => {
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        setSource({ id, url, error: "" });
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted)
          setSource({
            id,
            url: "",
            error:
              reason instanceof Error
                ? reason.message
                : "دریافت فایل ناموفق بود.",
          });
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, retry]);
  const current = source?.id === id ? source : null;
  if (current?.error)
    return (
      <div
        role="alert"
        className="rounded-xl bg-sunken p-4 text-[12px] text-danger-500"
      >
        {current.error}
        <button
          className="btn btn-outline btn-sm ms-3"
          onClick={() => setRetry((x) => x + 1)}
        >
          تلاش دوباره
        </button>
      </div>
    );
  if (!current?.url)
    return (
      <p
        role="status"
        className="rounded-xl bg-sunken p-5 text-[12px] text-tertiary"
      >
        در حال دریافت {kind === "image" ? "تصویر" : "ویدئو"}…
      </p>
    );
  return kind === "image" ? (
    <img
      src={current.url}
      alt="تصویر مطلب آموزشی"
      className="mx-auto max-h-[520px] max-w-full rounded-xl object-contain"
    />
  ) : (
    <video
      controls
      preload="metadata"
      src={current.url}
      className="mx-auto max-h-[520px] w-full rounded-xl bg-black"
      aria-label="ویدئوی آموزشی"
    />
  );
}

export default function TrainingCenter() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{
    levels: TrainingLevel[];
    syllabi: TrainingSyllabus[];
    contents: TrainingContent[];
  }>({ levels: [], syllabi: [], contents: [] });
  const [detail, setDetail] = useState<TrainingContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadedScope, setLoadedScope] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [level, setLevel] = useState("");
  const [topic, setTopic] = useState("");
  const [search, setSearch] = useState("");
  useEffect(() => {
    let alive = true;
    Promise.all([
      trainingOptions(),
      id
        ? trainingContent(id).then((item) => ({
            detail: item,
            contents: [] as TrainingContent[],
          }))
        : trainingContents().then((contents) => ({ detail: null, contents })),
    ])
      .then(([options, result]) => {
        if (alive) {
          setData({ ...options, contents: result.contents });
          setDetail(result.detail);
          setError("");
        }
      })
      .catch((reason: unknown) => {
        if (alive)
          setError(
            reason instanceof Error
              ? reason.message
              : "دریافت آموزش‌ها ناموفق بود.",
          );
      })
      .finally(() => {
        if (alive) {
          setLoading(false);
          setLoadedScope(id || "");
        }
      });
    return () => {
      alive = false;
    };
  }, [id, retry]);
  const isLoading = loading || loadedScope !== (id || "");
  const topics = data.syllabi.filter((s) => !level || s.levelId === level);
  const visible = data.contents.filter(
    (c) =>
      c.title.includes(search.trim()) &&
      (!topic || c.syllabusIds.includes(topic)) &&
      (!level || c.syllabusIds.some((s) => topics.some((t) => t.id === s))),
  );
  const refresh = () => {
    setLoading(true);
    setRetry((x) => x + 1);
  };
  return (
    <main dir="rtl" className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
      <div className={`flex flex-wrap items-start gap-4 ${id ? "flex-row-reverse justify-end" : "justify-between"}`}>
        <div>
          <h1 className="font-display font-bold text-[21px]">
            {id && detail ? detail.title : "مرکز آموزش"}
          </h1>
          <p className="mt-1 text-[12.5px] text-tertiary">
            {id
              ? "مطالعه و مشاهده محتوای آموزشی"
              : "یادگیری مرحله‌به‌مرحله · سطح‌ها، سرفصل‌ها و مطالب آموزشی"}
          </p>
        </div>
        {id ? (
          <Link
            to={all_routes.trainingCenter}
            className="header-icon-btn shrink-0"
            aria-label="بازگشت به مرکز آموزش"
            title="بازگشت به مرکز آموزش"
          >
            <i className="icon-arrow-right text-[15px]" style={{ transform: "none" }} aria-hidden="true" />
          </Link>
        ) : (
          <button className="btn btn-outline !text-[12.5px]" onClick={refresh}>
            تازه‌سازی
          </button>
        )}
      </div>
      {isLoading && (
        <p
          role="status"
          className="surface-card text-center text-[13px] text-tertiary"
        >
          در حال دریافت آموزش‌ها…
        </p>
      )}
      {!isLoading && error && (
        <div role="alert" className="surface-card text-[13px] text-danger-500">
          {error}
          <button onClick={refresh} className="btn btn-outline btn-sm ms-3">
            تلاش دوباره
          </button>
        </div>
      )}
      {!isLoading && !error && id && detail && (
        <article className="surface-card p-5 lg:p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {data.syllabi
              .filter((s) => detail.syllabusIds.includes(s.id))
              .map((s) => (
                <span key={s.id} className="badge-soft badge-success">
                  {s.levelTitle} · {s.title}
                </span>
              ))}
          </div>
          {detail.imageId && <TrainingMedia id={detail.imageId} kind="image" />}
          {detail.body && (
            <div className="whitespace-pre-wrap break-words text-[14px] leading-8">
              {detail.body}
            </div>
          )}
          {detail.videoId && <TrainingMedia id={detail.videoId} kind="video" />}
          {!detail.body && !detail.imageId && !detail.videoId && (
            <p className="text-[12px] text-tertiary">
              محتوای تکمیلی این مطلب هنوز ثبت نشده است.
            </p>
          )}
        </article>
      )}
      {!id && !isLoading && !error && (
        <>
          <section className="surface-card !p-0 overflow-hidden">
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
              {data.levels.map((l) => (
                <button
                  key={l.id}
                  onClick={() => {
                    setLevel(l.id === level ? "" : l.id);
                    setTopic("");
                  }}
                  aria-pressed={l.id === level}
                  className={`flex items-center gap-3 rounded-lg border p-3 text-start ${l.id === level ? "border-[var(--color-primary-500)] bg-sunken" : "border-transparent bg-sunken"}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg badge-solid-primary">
                    <i className="icon-book-open text-[18px]" />
                  </span>
                  <div>
                    <h2 className="font-display text-[14px] font-bold">
                      {l.title}
                    </h2>
                    <p className="mt-1 text-[11px] text-tertiary">
                      {data.syllabi
                        .filter((s) => s.levelId === l.id)
                        .length.toLocaleString("fa-IR")}{" "}
                      سرفصل
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
          <section className="surface-card p-3">
            <div className="flex flex-wrap items-end gap-2.5">
              <div className="min-w-[200px] flex-1">
                <label
                  htmlFor="training-search"
                  className="mb-2 block text-[12px] text-tertiary"
                >
                  جستجوی مطالب
                </label>
                <div className="relative">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    id="training-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="عنوان مطلب…"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
              </div>
              <div className="min-w-[180px] flex-1">
                <label
                  htmlFor="training-level"
                  className="mb-2 block text-[12px] text-tertiary"
                >
                  سطح
                </label>
                <Select
                  inputId="training-level"
                  aria-label="سطح"
                  value={level}
                  onChange={(value) => {
                    setLevel(value || "");
                    setTopic("");
                  }}
                  options={[
                    { value: "", label: "همه سطح‌ها" },
                    ...data.levels.map((l) => ({
                      value: l.id,
                      label: l.title,
                    })),
                  ]}
                />
              </div>
              <div className="min-w-[180px] flex-1">
                <label
                  htmlFor="training-topic"
                  className="mb-2 block text-[12px] text-tertiary"
                >
                  سرفصل
                </label>
                <Select
                  inputId="training-topic"
                  aria-label="سرفصل"
                  value={topic}
                  onChange={(value) => setTopic(value || "")}
                  options={[
                    { value: "", label: "همه سرفصل‌ها" },
                    ...topics.map((t) => ({
                      value: t.id,
                      label: t.levelTitle + " · " + t.title,
                    })),
                  ]}
                />
              </div>
            </div>
          </section>
          <div className="space-y-3">
            {visible.map((c) => (
              <Link
                key={c.id}
                to={all_routes.trainingCenter + "/" + c.id}
                className="surface-card is-interactive p-3.5 flex items-center gap-3.5"
              >
                <span className="grid place-items-center size-16 rounded-lg shrink-0 badge-solid-primary">
                  <i
                    className={
                      c.videoId
                        ? "icon-play text-[22px]"
                        : "icon-book-open-check text-[22px]"
                    }
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[13.5px] font-semibold">
                    {c.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {data.syllabi
                      .filter((t) => c.syllabusIds.includes(t.id))
                      .map((t) => (
                        <span
                          key={t.id}
                          className="badge-soft badge-success !text-[9.5px]"
                        >
                          {t.levelTitle} · {t.title}
                        </span>
                      ))}
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-[11.5px] font-semibold u-color-color-primary-600">
                  <span className="hidden sm:inline">مشاهده آموزش</span>
                  <i className="icon-chevron-left" />
                </span>
              </Link>
            ))}
          </div>
          {!visible.length && (
            <p
              role="status"
              className="surface-card py-10 text-center text-[13px] text-tertiary"
            >
              {data.contents.length
                ? "مطلبی با این فیلترها پیدا نشد."
                : "هنوز مطلب آموزشی منتشر نشده است."}
            </p>
          )}
        </>
      )}
    </main>
  );
}
