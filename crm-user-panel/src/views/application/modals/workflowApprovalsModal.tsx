import { useEffect, useId, useState, type ReactNode } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

export type RecordField = {
  key: string;
  label: string;
  required?: boolean;
  kind?: "input" | "textarea" | "select";
  options?: string[];
  placeholder?: string;
  // Consecutive half fields sit side by side; the first one pairs with the read-only ID.
  half?: boolean;
};

export type RecordForm = {
  mode: "add" | "edit";
  // Changes on every open so the form refills.
  key: number;
  id: string;
  values: Record<string, string>;
};

export type ExportRequest = { key: number; format: string };

const FIELD =
  "w-full px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const LABEL = "text-[12.5px] font-semibold mb-1 inline-block";
const INVALID = " !border-danger-500";
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

type RecordFormBodyProps = {
  form: RecordForm;
  fields: RecordField[];
  titleId: string;
  onClose: () => void;
  onSubmit: (values: Record<string, string>) => void;
};

const RecordFormBody = ({ form, fields, titleId, onClose, onSubmit }: RecordFormBodyProps) => {
  const [values, setValues] = useState(form.values);
  const [showErrors, setShowErrors] = useState(false);
  const missing = (field: RecordField) => !!field.required && !values[field.key]?.trim();
  const invalid = (field: RecordField) => showErrors && missing(field);
  const set = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const fieldId = (key: string) => `workflow-${form.mode}-${key}`;

  const control = (field: RecordField) => {
    const id = fieldId(field.key);
    if (field.kind === "select") {
      return (
        <Select
          inputId={id}
          options={toOptions(field.options ?? [])}
          value={values[field.key] || null}
          onChange={(value) => set(field.key, value ?? "")}
          hasError={invalid(field)}
        />
      );
    }
    const props = {
      id,
      className: `${FIELD}${invalid(field) ? INVALID : ""}`,
      "aria-invalid": invalid(field) || undefined,
      placeholder: field.placeholder,
      value: values[field.key] ?? "",
    };
    return field.kind === "textarea" ? (
      <textarea rows={4} {...props} onChange={(event) => set(field.key, event.target.value)} />
    ) : (
      <input type="text" {...props} onChange={(event) => set(field.key, event.target.value)} />
    );
  };

  const fieldBlock = (field: RecordField) => (
    <div key={field.key}>
      <label htmlFor={fieldId(field.key)} className={LABEL}>
        {field.label}
        {field.required && (
          <>
            {" "}
            <span className="u-color-color-danger-600">*</span>
          </>
        )}
      </label>
      {control(field)}
    </div>
  );

  // The ID and the first field share a row; later half fields pair up the same way.
  const [first, ...rest] = fields;
  const blocks: ReactNode[] = [
    <div key="id-row" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label htmlFor={fieldId("id")} className={LABEL}>
          ID <span className="u-color-color-danger-600">*</span>
        </label>
        <input
          id={fieldId("id")}
          type="text"
          value={form.id}
          readOnly
          className="w-full px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle_col"
        />
      </div>
      {fieldBlock(first)}
    </div>,
  ];
  for (let index = 0; index < rest.length; index++) {
    const field = rest[index];
    const next = rest[index + 1];
    if (field.half && next?.half) {
      blocks.push(
        <div key={field.key} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {fieldBlock(field)}
          {fieldBlock(next)}
        </div>,
      );
      index++;
    } else {
      blocks.push(fieldBlock(field));
    }
  }

  const submit = () => {
    if (fields.some(missing)) {
      setShowErrors(true);
      return;
    }
    onSubmit(values);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <h2 id={titleId} className="font-display font-bold text-[15px]">
          {form.mode === "add" ? "Add Record" : "Edit Record"}
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {blocks}
        <div className="flex items-center justify-between gap-3 mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
            انصراف
          </button>
          <button type="submit" className="btn btn-primary !text-[12.5px]">
            {form.mode === "add" ? "Create New" : "Save Changes"}
          </button>
        </div>
      </form>
    </>
  );
};

// "Exporting as PDF…" for a moment, then "PDF export ready".
const ExportStatusBody = ({ format, onClose }: { format: string; onClose: () => void }) => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return ready ? (
    <div className="flex flex-col items-center">
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[20px]" />
      </span>
      <p className="font-display font-bold text-[14px]">{`${format} export ready`}</p>
      <p className="text-[12.5px] mt-1 mb-5 u-color-text-tertiary">Your file has been downloaded.</p>
      <button type="button" className="btn btn-primary !text-[12.5px] w-full" onClick={onClose}>
        بستن
      </button>
    </div>
  ) : (
    <div className="flex flex-col items-center">
      <span className="grid place-items-center size-11 rounded-full mb-3 u-background-color-primary-100">
        <i className="icon-loader-2 text-[18px] animate-spin u-color-color-primary-600" />
      </span>
      <p className="font-display font-bold text-[14px]">{`Exporting as ${format}…`}</p>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">This will only take a moment.</p>
    </div>
  );
};

type WorkflowApprovalsModalProps = {
  fields: RecordField[];
  form: RecordForm | null;
  onFormClose: () => void;
  onFormSubmit: (values: Record<string, string>) => void;
  deleteOpen: boolean;
  onDeleteClose: () => void;
  onDeleteConfirm: () => void;
  exportRequest: ExportRequest | null;
  onExportClose: () => void;
};

const WorkflowApprovalsModal = ({
  fields,
  form,
  onFormClose,
  onFormSubmit,
  deleteOpen,
  onDeleteClose,
  onDeleteConfirm,
  exportRequest,
  onExportClose,
}: WorkflowApprovalsModalProps) => {
  const formTitleId = useId();
  const deleteTitleId = useId();
  // Keep the last form / export on screen while the dialog fades out.
  const [shownForm, setShownForm] = useState(form);
  if (form && form !== shownForm) setShownForm(form);
  const [shownExport, setShownExport] = useState(exportRequest);
  if (exportRequest && exportRequest !== shownExport) setShownExport(exportRequest);

  return (
    <>
      <Modal open={!!form} onClose={onFormClose} labelledBy={formTitleId} dialogClassName="!max-w-[420px] p-5">
        {shownForm && (
          <RecordFormBody
            key={shownForm.key}
            form={shownForm}
            fields={fields}
            titleId={formTitleId}
            onClose={onFormClose}
            onSubmit={onFormSubmit}
          />
        )}
      </Modal>
      <Modal
        open={deleteOpen}
        onClose={onDeleteClose}
        labelledBy={deleteTitleId}
        dialogClassName="!max-w-[320px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-10 rounded-lg mb-4 u-background-color-danger-100">
          <i className="icon-trash-2 text-[18px] u-color-color-danger-600" />
        </span>
        <p id={deleteTitleId} className="font-display font-bold text-[14px] mb-1">
          Delete Confirmation
        </p>
        <p className="text-[12.5px] mb-5 u-color-text-tertiary">Are you sure you want to delete this record?</p>
        <div className="flex flex-col gap-2 w-full">
          <button
            type="button"
            className="btn !text-[12.5px] w-full u-background-color-danger-600_color-fff"
            onClick={onDeleteConfirm}
          >
            Yes, Delete
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px] w-full order-last ms-auto" onClick={onDeleteClose}>
            انصراف
          </button>
        </div>
      </Modal>
      <Modal
        open={!!exportRequest}
        onClose={onExportClose}
        dialogClassName="!max-w-[320px] p-6 flex flex-col items-center text-center"
      >
        {shownExport && <ExportStatusBody key={shownExport.key} format={shownExport.format} onClose={onExportClose} />}
      </Modal>
    </>
  );
};

export default WorkflowApprovalsModal;
