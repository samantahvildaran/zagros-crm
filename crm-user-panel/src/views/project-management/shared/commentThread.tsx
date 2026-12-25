import { useState } from "react";
import ImageWithBasePath from "../../../components/image-with-base-path";

export type Comment = { id: number; author: string; avatar: string; text: string; when: string };

interface CommentThreadProps {
  initialComments: Comment[];
  // How the page words its avatar alt text: "avatar" or "profile photo".
  altSuffix: string;
}

const CURRENT_USER = { name: "Amelia Hart", avatar: "avatar-01" };

// "Jul 18, 2026, 4:20 PM"
const timestamp = (date: Date) =>
  `${date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}, ${date.toLocaleTimeString(
    "en-US",
    { hour: "numeric", minute: "2-digit" },
  )}`;

// The Comments card: the thread, then the signed-in user's input; Send or Enter posts.
const CommentThread = ({ initialComments, altSuffix }: CommentThreadProps) => {
  const [comments, setComments] = useState(initialComments);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setComments((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((comment) => comment.id)) + 1,
        author: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
        text,
        when: timestamp(new Date()),
      },
    ]);
    setDraft("");
  };

  return (
    <div className="surface-card p-5">
      <h2 className="font-display font-bold text-[14px] mb-3.5">نظرات</h2>
      <div className="space-y-3.5">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-2.5">
            <ImageWithBasePath
              src={`assets/img/avatar/${comment.avatar}.jpg`}
              className="size-8 rounded-full shrink-0"
              alt={`${comment.author} ${altSuffix}`}
            />
            <div className="flex-1 min-w-0">
              <div className="p-2.5 rounded-lg text-[12.5px] u-background-surface-sunken">
                <span className="font-semibold">{comment.author}</span> {comment.text}
              </div>
              <p className="text-[10.5px] mt-1 u-color-text-tertiary">{comment.when}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2.5 mt-4">
        <ImageWithBasePath
          src={`assets/img/avatar/${CURRENT_USER.avatar}.jpg`}
          className="size-8 rounded-full shrink-0"
          alt={`Current user ${altSuffix}`}
        />
        <input
          type="text"
          placeholder="Add a comment…"
          aria-label="Add a comment"
          className="flex-1 px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && send()}
        />
        <button type="button" className="btn btn-primary !text-[12.5px] !px-3" aria-label="ارسال" onClick={send}>
          <i className="icon-send text-[13px]" />
        </button>
      </div>
    </div>
  );
};

export default CommentThread;
