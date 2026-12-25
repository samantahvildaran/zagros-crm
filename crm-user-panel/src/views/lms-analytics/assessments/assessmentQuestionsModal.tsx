import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { QUESTION_TYPES } from "./assessmentQuestionsData";

const TYPE_OPTIONS = QUESTION_TYPES.map((value) => ({ value, label: value }));

interface AddLibraryQuestionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (text: string, topic: string, type: string) => void;
}

const AddLibraryQuestionModal = ({ open, onClose, onSubmit }: AddLibraryQuestionModalProps) => {
  const [text, setText] = useState("");
  const [topic, setTopic] = useState("");
  const [type, setType] = useState(QUESTION_TYPES[0]);
  const [explanation, setExplanation] = useState("");
  const [showError, setShowError] = useState(false);

  const submit = () => {
    if (!text.trim() || !topic.trim()) {
      setShowError(true);
      return;
    }
    onSubmit(text.trim(), topic.trim(), type);
    setText("");
    setTopic("");
    setType(QUESTION_TYPES[0]);
    setExplanation("");
    setShowError(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">Add Question</h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
            Question Text <span className="text-danger-500">*</span>
          </label>
          <textarea
            rows={3}
            placeholder="e.g. What problem do compound components solve?"
            className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
              Topic <span className="text-danger-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. React"
              className="w-full field-control"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">نوع</label>
            <Select aria-label="نوع" options={TYPE_OPTIONS} value={type} onChange={(value) => setType(value ?? QUESTION_TYPES[0])} />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">Explanation</label>
          <textarea
            rows={2}
            placeholder="Explain the correct answer (shown after submission)…"
            className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
            value={explanation}
            onChange={(event) => setExplanation(event.target.value)}
          />
        </div>
        {showError && (
          <div className="text-[11.5px] font-medium flex items-center gap-1.5 text-danger-600">
            <i className="icon-triangle-alert text-[12px]" />
            Please enter question text and a topic.
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          <i className="icon-check text-[13px]" />
          Add Question
        </button>
      </div>
    </Modal>
  );
};

export default AddLibraryQuestionModal;
