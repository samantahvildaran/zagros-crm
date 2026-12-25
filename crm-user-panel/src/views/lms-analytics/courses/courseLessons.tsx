import { useId, useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { all_routes } from "../../../routes/all_routes";
import { CertificateModal, ChaptersModal, FullCurriculumModal, ResourcesModal, ReviewsModal } from "./courseLessonsModal";
import { CURRICULUM, DISCUSSION_COMMENTS, INITIAL_NOTES, LESSON_DOWNLOADS, type LessonNote } from "./courseLessonsData";

type Tab = "overview" | "notes" | "discussion" | "downloads";
const TABS: { key: Tab; label: string; badge?: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "notes", label: "Notes" },
  { key: "discussion", label: "Discussion", badge: "12" },
  { key: "downloads", label: "Downloads" },
];

const LESSON_ROW_ICON: Record<string, string> = {
  done: "icon-chip is-success size-7 shrink-0",
  current: "grid place-items-center size-7 rounded-full shrink-0 u-background-color-primary-100_color-color-primary-700",
  upcoming: "grid place-items-center size-7 rounded-full shrink-0 u-background-surface-sunken",
  locked: "grid place-items-center size-7 rounded-full shrink-0 u-background-surface-sunken",
};

const CourseLessons = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const [notes, setNotes] = useState<LessonNote[]>(INITIAL_NOTES);
  const [newNote, setNewNote] = useState("");
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [comments, setComments] = useState(DISCUSSION_COMMENTS);
  const [newComment, setNewComment] = useState("");
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const notesId = useId();

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes((current) => [...current, { id: `${notesId}-${current.length}`, timestamp: "00:00", text: newNote.trim() }]);
    setNewNote("");
  };

  const askDeleteNote = (note: LessonNote) =>
    setDeleteRequest({
      title: "Delete this note?",
      message: "This note will be permanently removed from the lesson. This action cannot be undone.",
      onConfirm: () => setNotes((current) => current.filter((item) => item.id !== note.id)),
    });

  const postComment = () => {
    if (!newComment.trim()) return;
    setComments((current) => [
      ...current,
      { id: `comment-${current.length}`, name: "You", avatar: "assets/img/avatar/avatar-15.jpg", time: "just now", text: newComment.trim() },
    ]);
    setNewComment("");
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.courseCatalog} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Advanced React Patterns</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">8 chapters · 4,820 enrolled · 4.8 rating</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setChaptersOpen(true)}>
              <i className="icon-list-video text-[13px]" />
              Chapters
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setResourcesOpen(true)}>
              <i className="icon-folder text-[13px]" />
              Resources
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setReviewsOpen(true)}>
              <i className="icon-star text-[13px]" />
              دیدگاه‌ها
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setCertificateOpen(true)}>
              <i className="icon-award text-[13px]" />
              Certificate
            </button>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="surface-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <p className="text-[12.5px] font-semibold">Your progress</p>
            <p className="text-[12px] font-semibold u-color-color-primary-600">14 / 34 lessons · 41%</p>
          </div>
          <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
            <div className="h-full rounded-full w-[41%] bg-[var(--color-primary-500)]" />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* ============ Left: Player + Tabs ============ */}
          <div className="xl:col-span-8 space-y-4">
            {/* Video Player */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="relative aspect-video grid place-items-center bg-gradient-to-br from-[#0B1120] to-[#1E2A4A]">
                <a
                  href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                  target="_blank"
                  rel="noopener"
                  className="relative grid place-items-center size-16 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
                  aria-label="Play"
                >
                  <i className="icon-play text-[22px] text-[var(--color-primary-600)]" />
                </a>
                <span className="absolute bottom-3 right-3 px-2 py-1 rounded-md text-[11px] font-semibold text-white bg-black/60">
                  18:24
                </span>
              </div>
              <div className="p-4 flex flex-wrap items-start justify-between gap-3 border-b u-border-color-border-subtle">
                <div>
                  <h2 className="font-display font-bold text-[15px]">Compound Components</h2>
                  <p className="text-[12px] mt-1 u-color-text-tertiary">
                    Chapter 1: Getting Started · Lesson 2 of 4 · 18 min video
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" className="btn btn-outline !text-[12px] !px-2.5">
                    <i className="icon-bookmark text-[13px]" />
                    ذخیره
                  </button>
                  <button type="button" className="btn btn-primary !text-[12.5px]">
                    <i className="icon-check text-[13px]" />
                    Mark Complete
                  </button>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <button type="button" className="btn btn-ghost !text-[12.5px]">
                  <i className="icon-chevron-left text-[13px]" />
                  Introduction to React Patterns
                </button>
                <button type="button" className="btn btn-ghost !text-[12.5px]">
                  Render Props &amp; Hooks
                  <i className="icon-chevron-right text-[13px]" />
                </button>
              </div>
            </div>

            {/* Tabbed Content */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center gap-1 px-2 pt-2 border-b overflow-x-auto scroll-thin u-border-color-border-subtle" role="tablist">
                {TABS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`px-3.5 py-2.5 text-[12.5px] font-semibold shrink-0${tab === item.key ? " active" : " u-color-text-tertiary"}`}
                    role="tab"
                    aria-selected={tab === item.key}
                    onClick={() => setTab(item.key)}
                  >
                    {item.label}
                    {item.badge && <span className="badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5">{item.badge}</span>}
                  </button>
                ))}
              </div>

              {tab === "overview" && (
                <div role="tabpanel" className="p-5">
                  <h2 className="font-display font-bold text-[14px] mb-2">About this lesson</h2>
                  <p className="text-[12.5px] u-color-text-secondary">
                    Learn how compound components let you build flexible, expressive component APIs by sharing implicit
                    state between a parent and its children via context. We&apos;ll refactor a rigid Tabs component into a
                    composable one and cover common pitfalls.
                  </p>
                  <h2 className="font-display font-bold text-[14px] mt-5 mb-2.5">What you&apos;ll learn</h2>
                  <ul className="space-y-2 text-[12.5px] u-color-text-secondary">
                    <li className="flex items-start gap-2">
                      <i className="icon-check text-[13px] mt-0.5 u-color-color-success-500" />
                      Sharing state implicitly with React Context
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="icon-check text-[13px] mt-0.5 u-color-color-success-500" />
                      Designing flexible, composable component APIs
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="icon-check text-[13px] mt-0.5 u-color-color-success-500" />
                      Avoiding prop drilling in nested component trees
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="icon-check text-[13px] mt-0.5 u-color-color-success-500" />
                      Common pitfalls and when compound components aren&apos;t the right fit
                    </li>
                  </ul>
                  <h2 className="font-display font-bold text-[14px] mt-5 mb-2.5">Instructor</h2>
                  <div className="flex items-center gap-3">
                    <ImageWithBasePath src="assets/img/avatar/avatar-08.jpg" className="size-10 rounded-full object-cover" alt="Priya Nair profile photo" />
                    <div>
                      <p className="text-[12.5px] font-semibold">Priya Nair</p>
                      <p className="text-[11px] u-color-text-tertiary">Senior Frontend Engineer · 12 courses</p>
                    </div>
                  </div>
                </div>
              )}

              {tab === "notes" && (
                <div role="tabpanel" className="p-5 space-y-4">
                  <div className="flex items-start gap-2">
                    <textarea
                      rows={3}
                      placeholder="Add a note at the current timestamp..."
                      className="form-textarea flex-1 !text-[12.5px] !p-3 border u-border-color-border-default"
                      value={newNote}
                      onChange={(event) => setNewNote(event.target.value)}
                    />
                  </div>
                  <div className="flex justify-end">
                    <button type="button" className="btn btn-primary !text-[12.5px]" onClick={addNote}>
                      <i className="icon-plus text-[13px]" />
                      افزودن یادداشت
                    </button>
                  </div>
                  <div className="divide-y divide-[var(--border-subtle)] -mx-5">
                    {notes.map((note) => (
                      <div key={note.id} className="px-5 py-3 flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-semibold u-color-color-primary-600">{note.timestamp}</span>
                          <p className="text-[12.5px] mt-1">{note.text}</p>
                        </div>
                        <button
                          type="button"
                          className="header-icon-btn shrink-0"
                          aria-label="حذف"
                          onClick={() => askDeleteNote(note)}
                        >
                          <i className="icon-trash-2 text-[13px]" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "discussion" && (
                <div role="tabpanel" className="p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-8 rounded-full object-cover shrink-0" alt="Your profile photo" />
                    <textarea
                      rows={2}
                      placeholder="Ask a question about this lesson..."
                      className="form-textarea flex-1 !text-[12.5px] !p-3 border u-border-color-border-default"
                      value={newComment}
                      onChange={(event) => setNewComment(event.target.value)}
                    />
                  </div>
                  <div className="flex justify-end -mt-2">
                    <button type="button" className="btn btn-primary !text-[12.5px]" onClick={postComment}>
                      Post
                    </button>
                  </div>
                  <div className="space-y-4 pt-2">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex items-start gap-3">
                        <ImageWithBasePath src={comment.avatar} className="size-8 rounded-full object-cover shrink-0" alt={`${comment.name} profile photo`} />
                        <div className="flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[12.5px]">
                              {comment.name}
                              {comment.isInstructor && (
                                <span className="badge-soft badge-primary !text-[9.5px] !py-0 !px-1.5 ml-1">Instructor</span>
                              )}
                            </span>
                            <span className="text-[10.5px] u-color-text-tertiary">{comment.time}</span>
                          </span>
                          <p className="text-[12px] mt-1.5 u-color-text-secondary">{comment.text}</p>
                          <button type="button" className="text-[11px] font-semibold mt-1.5 u-color-color-primary-600">
                            Reply
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === "downloads" && (
                <div role="tabpanel" className="divide-y divide-[var(--border-subtle)]">
                  {LESSON_DOWNLOADS.map((download) => (
                    <button key={download.name} type="button" className="w-full flex items-center gap-3 p-4 hover:bg-[var(--surface-sunken)]">
                      <span className={`icon-chip ${download.chipClass} size-9`}>
                        <i className={`${download.icon} text-[15px]`} />
                      </span>
                      <div className="flex-1 text-start">
                        <p className="text-[12.5px] font-semibold">{download.name}</p>
                        <p className="text-[11px] u-color-text-tertiary">{download.size}</p>
                      </div>
                      <i className="icon-download text-[14px] u-color-text-tertiary" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ============ Right: Curriculum ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 border-b u-border-color-border-subtle flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">Course Content</h2>
                <span className="text-[11px] u-color-text-tertiary">14/34 done</span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)] max-h-[720px] overflow-y-auto scroll-thin">
                {CURRICULUM.map((chapter) => (
                  <div key={chapter.title}>
                    <div className="p-3 flex items-center justify-between bg-[var(--surface-sunken)]">
                      <p className="text-[12px] font-semibold">{chapter.title}</p>
                      <span className="text-[10.5px] u-color-text-tertiary">{chapter.progress}</span>
                    </div>
                    {chapter.lessons.map((lesson) => (
                      <div
                        key={lesson.title}
                        className={`flex items-center gap-3 p-3 pl-4${lesson.state === "current" ? " bg-[var(--color-primary-50)]" : " hover:bg-[var(--surface-sunken)]"}`}
                      >
                        <span className={LESSON_ROW_ICON[lesson.state]}>
                          <i
                            className={`${lesson.icon} ${lesson.state === "done" ? "text-[12px]" : lesson.state === "upcoming" ? "text-[11px] u-color-text-tertiary" : lesson.state === "locked" ? "text-[11px] u-color-text-tertiary" : "text-[12px]"}`}
                          />
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-semibold truncate">{lesson.title}</p>
                          <p className={`text-[10.5px]${lesson.state === "current" ? " u-color-color-primary-600" : " u-color-text-tertiary"}`}>
                            {lesson.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="w-full flex items-center justify-center gap-1.5 p-3 text-[12px] font-semibold border-t u-border-color-border-subtle u-color-color-primary-600 hover:bg-[var(--surface-sunken)]"
                onClick={() => setCurriculumOpen(true)}
              >
                View Full Curriculum
                <i className="icon-chevron-right text-[12px]" />
              </button>
            </div>

            <div className="surface-card p-4">
              <h2 className="font-display font-bold text-[14px] mb-3">Course Stats</h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-2 u-color-text-tertiary">
                    <i className="icon-clock text-[13px]" />
                    Total duration
                  </span>
                  <span className="font-semibold">9h 45m</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-2 u-color-text-tertiary">
                    <i className="icon-list-video text-[13px]" />
                    Lessons
                  </span>
                  <span className="font-semibold">34</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-2 u-color-text-tertiary">
                    <i className="icon-file-question text-[13px]" />
                    Quizzes
                  </span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-2 u-color-text-tertiary">
                    <i className="icon-award text-[13px]" />
                    Certificate
                  </span>
                  <span className="font-semibold">On completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ChaptersModal open={chaptersOpen} onClose={() => setChaptersOpen(false)} />
      <ResourcesModal open={resourcesOpen} onClose={() => setResourcesOpen(false)} />
      <ReviewsModal open={reviewsOpen} onClose={() => setReviewsOpen(false)} />
      <CertificateModal open={certificateOpen} onClose={() => setCertificateOpen(false)} />
      <FullCurriculumModal open={curriculumOpen} onClose={() => setCurriculumOpen(false)} />
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default CourseLessons;
