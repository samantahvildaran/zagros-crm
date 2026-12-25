import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import {
  DIFFICULTY_BADGE_CLASS,
  QUESTION_DIFFICULTIES,
  QUESTION_TOPICS,
  QUESTION_TYPES,
  QUESTIONS,
  STATUS_BADGE_CLASS,
  TOPIC_BADGE_CLASS,
  type QuestionEntry,
} from "./questionBankData";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const QuestionBank = () => {
  const [questions, setQuestions] = useState<QuestionEntry[]>(QUESTIONS);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All Topics");
  const [difficulty, setDifficulty] = useState("All Difficulties");
  const [type, setType] = useState("All Types");
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const visibleQuestions = questions.filter(
    (question) =>
      question.text.toLowerCase().includes(search.toLowerCase()) &&
      (topic === "All Topics" || question.topic === topic) &&
      (difficulty === "All Difficulties" || question.difficulty === difficulty) &&
      (type === "All Types" || question.type === type),
  );

  const askDelete = (question: QuestionEntry) =>
    setDeleteRequest({
      title: "Delete Question?",
      message: "This question will be permanently removed from the question bank. This action cannot be undone.",
      onConfirm: () => setQuestions((current) => current.filter((item) => item.id !== question.id)),
    });

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.examPlanner} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Question Bank</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Mathematics · 284 questions</p>
          </div>
        </div>
        <Link to={all_routes.questionBankAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          Add Question
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="surface-card p-3.5">
          <p className="text-[18px] font-display font-bold">284</p>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Total Questions</p>
        </div>
        <div className="surface-card p-3.5">
          <p className="text-[18px] font-display font-bold text-success-500">198</p>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Published</p>
        </div>
        <div className="surface-card p-3.5">
          <p className="text-[18px] font-display font-bold text-warning-500">31</p>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Needs Review</p>
        </div>
        <div className="surface-card p-3.5">
          <p className="text-[18px] font-display font-bold">7</p>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Topics Covered</p>
        </div>
      </div>

      <div className="surface-card p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="text"
              placeholder="Search questions…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select aria-label="Topic" options={toOptions(QUESTION_TOPICS)} value={topic} onChange={(value) => setTopic(value ?? "All Topics")} />
          <Select
            aria-label="سختی"
            options={toOptions(QUESTION_DIFFICULTIES)}
            value={difficulty}
            onChange={(value) => setDifficulty(value ?? "All Difficulties")}
          />
          <Select aria-label="نوع" options={toOptions(QUESTION_TYPES)} value={type} onChange={(value) => setType(value ?? "All Types")} />
        </div>
      </div>

      <div className="space-y-3">
        {visibleQuestions.map((question) => (
          <div key={question.id} className="surface-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`badge-soft ${TOPIC_BADGE_CLASS[question.topic] ?? "badge-neutral"}`}>{question.topic}</span>
                <span className={`badge-soft ${DIFFICULTY_BADGE_CLASS[question.difficulty]}`}>{question.difficulty}</span>
                <span className="badge-soft badge-info">{question.type}</span>
                <span className={`badge-soft ${STATUS_BADGE_CLASS[question.status]}`}>{question.status}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button type="button" className="header-icon-btn !size-7" aria-label="مشاهده">
                  <i className="icon-eye text-[13px]" />
                </button>
                <Link to={all_routes.questionBankAdd} className="header-icon-btn !size-7" aria-label="ویرایش">
                  <i className="icon-pencil text-[13px]" />
                </Link>
                <button type="button" className="header-icon-btn !size-7" aria-label="حذف" onClick={() => askDelete(question)}>
                  <i className="icon-trash-2 text-[13px]" />
                </button>
              </div>
            </div>
            <p className="text-[12.5px] font-medium mt-2.5">{question.text}</p>
            <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 text-[11px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <i className="icon-target text-[11px]" />
                {question.marks}
              </span>
              <span className="flex items-center gap-1">
                <i className="icon-repeat text-[11px]" />
                Used in {question.usedInQuizzes} quizzes
              </span>
              <span className="flex items-center gap-1">
                <i className="icon-clock text-[11px]" />
                Last used {question.lastUsed}
              </span>
              <span className="flex items-center gap-1">
                <i className="icon-user text-[11px]" />
                Added by {question.addedBy}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <p className="text-[11.5px] u-color-text-tertiary">Showing {visibleQuestions.length} of 284 questions</p>
        <div className="flex items-center gap-1.5">
          <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" disabled>
            قبلی
          </button>
          <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
            بعدی
          </button>
        </div>
      </div>

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </main>
  );
};

export default QuestionBank;
