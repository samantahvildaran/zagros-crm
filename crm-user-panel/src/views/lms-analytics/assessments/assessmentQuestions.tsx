import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import { LIBRARY_QUESTIONS, type LibraryQuestion } from "./assessmentQuestionsData";
import AddLibraryQuestionModal from "./assessmentQuestionsModal";

const AssessmentQuestions = () => {
  const [questions, setQuestions] = useState<LibraryQuestion[]>(LIBRARY_QUESTIONS);
  const [addOpen, setAddOpen] = useState(false);

  const addQuestion = (text: string, topic: string, type: string) =>
    setQuestions((current) => [
      { id: `lq-new-${current.length}`, topic, topicBadgeClass: "badge-neutral", type, text },
      ...current,
    ]);

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.quizBuilder} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Question Library</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">{questions.length} reusable questions</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setAddOpen(true)}>
          <i className="icon-plus text-[13px]" />
          Add Question
        </button>
      </div>
      <div className="space-y-3">
        {questions.map((question) => (
          <div key={question.id} className="surface-card p-4">
            <div className="flex items-center justify-between">
              <span className={`badge-soft ${question.topicBadgeClass}`}>{question.topic}</span>
              <span className="badge-soft badge-neutral">{question.type}</span>
            </div>
            <p className="text-[12.5px] font-medium mt-2">{question.text}</p>
          </div>
        ))}
      </div>

      <AddLibraryQuestionModal open={addOpen} onClose={() => setAddOpen(false)} onSubmit={addQuestion} />
    </main>
  );
};

export default AssessmentQuestions;
