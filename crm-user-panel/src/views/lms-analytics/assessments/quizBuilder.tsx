import { useState } from "react";
import { Link } from "react-router-dom";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { all_routes } from "../../../routes/all_routes";
import { INITIAL_QUESTIONS, type QuizQuestion } from "./quizBuilderData";
import AddQuizQuestionModal from "./quizBuilderModal";

const QuizBuilder = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(INITIAL_QUESTIONS);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [timeLimit, setTimeLimit] = useState(15);
  const [passingScore, setPassingScore] = useState(70);
  const [attempts, setAttempts] = useState(3);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleAnswers, setShuffleAnswers] = useState(true);
  const [showAnswersAfter, setShowAnswersAfter] = useState(false);

  const totalPoints = questions.reduce((sum, question) => sum + question.points, 0);

  const duplicateQuestion = (question: QuizQuestion) =>
    setQuestions((current) => [...current, { ...question, id: `${question.id}-copy-${current.length}` }]);

  const askDelete = (question: QuizQuestion) =>
    setDeleteRequest({
      title: "Delete Question?",
      message: "This question will be removed from the quiz. This action cannot be undone.",
      onConfirm: () => setQuestions((current) => current.filter((item) => item.id !== question.id)),
    });

  const addQuestion = (text: string, options: QuizQuestion["options"]) =>
    setQuestions((current) => [
      ...current,
      { id: `q${current.length + 1}`, text, type: "Multiple Choice", points: 10, options },
    ]);

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      {/* ============ Hero ============ */}
      <div className="surface-card !p-0 overflow-hidden animate-rise-in">
        <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="grid place-items-center size-12 rounded-2xl shrink-0 u-background-rgb-255-255-255-0-4">
                <i className="icon-file-question text-[20px] u-color-fff" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[20px] u-color-fff">Compound Components Quiz</h1>
                  <span className="badge-soft badge-neutral !bg-white/15 !text-white">
                    <i className="icon-pencil text-[9px]" />
                    پیش‌نویس
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">Advanced React Patterns · Module 2 assessment</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={all_routes.assessmentQuestions} className="btn btn-glass !text-[12.5px]">
                <i className="icon-database text-[13px]" />
                Question Library
              </Link>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-[var(--border-subtle)]">
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary">Questions</p>
            <p className="text-[17px] font-display font-bold mt-1">{questions.length}</p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary">Total Points</p>
            <p className="text-[17px] font-display font-bold mt-1 u-color-color-primary-600">{totalPoints} pts</p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary">Time Limit</p>
            <p className="text-[17px] font-display font-bold mt-1">{timeLimit} min</p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary">Passing Score</p>
            <p className="text-[17px] font-display font-bold mt-1 u-color-color-success-600">{passingScore}%</p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary">Attempts Left</p>
            <p className="text-[17px] font-display font-bold mt-1">{attempts}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[14px]">Questions</h2>
            <span className="text-[11.5px] u-color-text-tertiary">
              Drag <i className="icon-grip-vertical text-[11px] align-middle" /> to reorder
            </span>
          </div>
          <div className="space-y-3.5 pb-4">
            {questions.map((question, index) => (
              <div key={question.id} className="surface-card p-5">
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center size-8 rounded-lg shrink-0 u-color-text-tertiary">
                      <i className="icon-grip-vertical text-[14px]" />
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="badge-soft badge-primary">Question {index + 1}</span>
                      <span className="badge-soft badge-neutral">{question.type}</span>
                      <span className="badge-soft badge-neutral">{question.points} pts</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="header-icon-btn !size-7"
                      title="تکثیر"
                      aria-label="Copy"
                      onClick={() => duplicateQuestion(question)}
                    >
                      <i className="icon-copy text-[12px]" />
                    </button>
                    <button
                      type="button"
                      className="header-icon-btn !size-7"
                      title="حذف"
                      aria-label="حذف"
                      onClick={() => askDelete(question)}
                    >
                      <i className="icon-trash-2 text-[12px]" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  defaultValue={question.text}
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none mb-3 u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <div className="space-y-2">
                  {question.options.map((option) => (
                    <label
                      key={option.text}
                      className={`flex items-center gap-2 p-2.5 rounded-lg text-[12px] ${option.correct ? "u-background-color-success-50" : "u-background-surface-sunken"}`}
                    >
                      <input type="radio" defaultChecked={option.correct} className="size-4 u-accent-color-color-success-600" />
                      {option.text}
                      {option.correct && <i className="icon-check-circle-2 text-[13px] ms-auto u-color-color-success-600" />}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px] w-full justify-center" onClick={() => setAddOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Add Question
          </button>
        </div>
        {/* Right rail */}
        <div className="xl:col-span-4 space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3.5">Quiz Settings</h2>
            <div className="space-y-3.5">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                  Time Limit (minutes)
                </label>
                <input
                  type="number"
                  className="w-full field-control !text-[12.5px]"
                  value={timeLimit}
                  onChange={(event) => setTimeLimit(Number(event.target.value))}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                  Passing Score (%)
                </label>
                <input
                  type="number"
                  className="w-full field-control !text-[12.5px]"
                  value={passingScore}
                  onChange={(event) => setPassingScore(Number(event.target.value))}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                  Attempts Allowed
                </label>
                <input
                  type="number"
                  className="w-full field-control !text-[12.5px]"
                  value={attempts}
                  onChange={(event) => setAttempts(Number(event.target.value))}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12.5px]">Shuffle questions</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={shuffleQuestions} onChange={(event) => setShuffleQuestions(event.target.checked)} />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px]">Shuffle answers</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={shuffleAnswers} onChange={(event) => setShuffleAnswers(event.target.checked)} />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px]">Show correct answers after</span>
                <label className="toggle-switch">
                  <input type="checkbox" checked={showAnswersAfter} onChange={(event) => setShowAnswersAfter(event.target.checked)} />
                  <span className="toggle-track" />
                  <span className="toggle-thumb" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddQuizQuestionModal open={addOpen} onClose={() => setAddOpen(false)} onSubmit={addQuestion} />
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </main>
  );
};

export default QuizBuilder;
