import { useRef, useState } from "react";

/**
 * A list of repeatable form rows ("Add Milestone", "Add Rate"…). Each row keeps a stable id, so its
 * uncontrolled inputs keep what was typed while other rows come and go. Removing the last
 * `minRows` rows is ignored.
 */
export function useRowList(initialCount: number, minRows = 1) {
  const [ids, setIds] = useState(() => Array.from({ length: initialCount }, (_, index) => index));
  const nextId = useRef(initialCount);

  return {
    ids,
    add: () => {
      const id = nextId.current++;
      setIds((current) => [...current, id]);
    },
    remove: (id: number) =>
      setIds((current) => (current.length <= minRows ? current : current.filter((existing) => existing !== id))),
  };
}
