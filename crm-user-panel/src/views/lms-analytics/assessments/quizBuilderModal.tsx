import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import type { QuizAnswerOption } from "./quizBuilderData";

interface AddQuizQuestionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (text: string, options: QuizAnswerOption[]) => void;
}

const AddQuizQuestionModal = ({ open, onClose, onSubmit }: AddQuizQuestionModalProps) => {
  const [text, setText] = useState("");
  const [points, setPoints] = useState(10);
  const [options, setOptions] = useState(["", "", ""]);
  const [correct, setCorrect] = useState(0);
  const [showError, setShowError] = useState(false);

  const setOption = (index: number, value: string) =>
    setOptions((current) => current.map((option, i) => (i === index ? value : option)));
  const addOption = () => setOptions((current) => [...current, ""]);

  const submit = () => {
    if (!text.trim()) {
      setShowError(true);
      return;
    }
    onSubmit(
      text.trim(),
      options.filter((option) => option.trim()).map((option, index) => ({ text: option, correct: index === correct })),
    );
    setText("");
    setPoints(10);
    setOptions(["", "", ""]);
    setCorrect(0);
    setShowError(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">Add Question</h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Question Text <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. What is a render prop?"
            className="w-full field-control"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          {showError && <p className="text-[11px] mt-1 u-color-color-danger-600">Question text is required.</p>}
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">Points</label>
          <input
            type="number"
            min={1}
            className="w-full field-control"
            value={points}
            onChange={(event) => setPoints(Number(event.target.value))}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Answer Options
          </label>
          <div className="space-y-2 mt-1.5">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="newQuestionCorrect"
                  className="size-4 shrink-0 u-accent-color-color-success-600"
                  checked={correct === index}
                  onChange={() => setCorrect(index)}
                />
                <input
                  type="text"
                  placeholder={`Option ${index + 1}${index === 0 ? " (correct)" : ""}`}
                  className="w-full field-control"
                  value={option}
                  onChange={(event) => setOption(index, event.target.value)}
                />
              </div>
            ))}
          </div>
          <button type="button" className="text-[11.5px] font-semibold mt-2 u-color-color-primary-600" onClick={addOption}>
            <i className="icon-plus text-[10px]" /> Add Option
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          Add Question
        </button>
      </div>
    </Modal>
  );
};

export default AddQuizQuestionModal;
