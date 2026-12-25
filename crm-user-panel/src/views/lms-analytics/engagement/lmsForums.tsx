import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

interface ForumTopic {
  id: string;
  title: string;
  detail: string;
  replies: number;
}

const INITIAL_TOPICS: ForumTopic[] = [
  { id: "t1", title: "Are render props still relevant with hooks?", detail: "Advanced React Patterns · Started by Liam Sanders", replies: 3 },
  { id: "t2", title: "Best resources for Big-O practice?", detail: "Data Structures & Algorithms · Started by Emma Whitfield", replies: 12 },
];

const LmsForums = () => {
  const [topics] = useState(INITIAL_TOPICS);

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.lmsActivityFeed} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Forums</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Course-wide discussion boards</p>
          </div>
        </div>
        <Link to={all_routes.forumTopicAdd} className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          New Topic
        </Link>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="divide-y divide-[var(--border-subtle)]">
          {topics.map((topic) => (
            <Link key={topic.id} to={all_routes.lmsDiscussions} className="flex items-center justify-between p-4 hover:bg-[var(--surface-sunken)]">
              <div>
                <p className="text-[12.5px] font-semibold">{topic.title}</p>
                <p className="text-[11px] u-color-text-tertiary">{topic.detail}</p>
              </div>
              <span className="text-[11px] u-color-text-tertiary">{topic.replies} replies</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default LmsForums;
