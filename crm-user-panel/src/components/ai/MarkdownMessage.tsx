import { useMemo } from "react";
const escapeText = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] || char));
const inline = (value: string) => escapeText(value)
  .replace(/`([^`\n]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
  .replace(/__([^_\n]+)__/g, "<strong>$1</strong>")
  .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
  .replace(/_([^_\n]+)_/g, "<em>$1</em>")
  // AI may return an authorized internal CRM route (for example
  // /quotation-details/42) or an external reference. Keep internal links in
  // the SPA and open external links in a protected new tab.
  .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g, (_match, label, href) =>
    href.startsWith('/')
      ? `<a class="btn btn-outline btn-sm inline-flex !px-2 !py-1 !text-[10px]" href="${href}">${label}</a>`
      : `<a href="${href}" target="_blank" rel="noreferrer noopener">${label}</a>`,
  );
const cells = (line: string) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
const tableRow = (line: string) => /^\s*\|?.+\|.+\|?\s*$/.test(line);
const divider = (line: string) => cells(line).length > 1 && cells(line).every((cell) => /^:?-{3,}:?$/.test(cell));
export default function MarkdownMessage({ content }: { content: string }) {
  const blocks = useMemo(() => {
    const lines = String(content || "").replace(/\r\n?/g, "\n").split("\n");
    const result: any[] = []; let code = false; let codeLines: string[] = []; let list: { ordered: boolean; items: string[] } | null = null;
    const flush = () => { if (list) result.push({ kind: list.ordered ? "ol" : "ul", value: list.items.join("\n") }); list = null; };
    for (let i = 0; i < lines.length; i += 1) { const line = lines[i];
      if (/^\s*```/.test(line)) { if (code) { result.push({ kind: "code", value: codeLines.join("\n") }); codeLines = []; } code = !code; continue; }
      if (code) { codeLines.push(line); continue; }
      if (tableRow(line) && divider(lines[i + 1] || "")) { flush(); const headers = cells(line); const rows: string[][] = []; i += 2; while (i < lines.length && tableRow(lines[i]) && !divider(lines[i])) rows.push(cells(lines[i++])); i -= 1; result.push({ kind: "table", table: { headers, rows } }); continue; }
      const heading = line.match(/^\s*(#{1,6})\s+(.+?)\s*#*$/); if (heading) { flush(); result.push({ kind: "heading", value: heading[2], level: heading[1].length }); continue; }
      const bullet = line.match(/^\s*[-*+]\s+(.+)$/); const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/); if (bullet || ordered) { const isOrdered = Boolean(ordered); if (!list || list.ordered !== isOrdered) { flush(); list = { ordered: isOrdered, items: [] }; } list.items.push((bullet || ordered)![1]); continue; }
      flush(); if (line.trim()) result.push({ kind: "p", value: line });
    }
    if (code) result.push({ kind: "code", value: codeLines.join("\n") }); flush(); return result;
  }, [content]);
  return <div className="ai-markdown space-y-2 break-words overflow-wrap-anywhere">{blocks.map((block, index) => {
    if (block.kind === "code") return <pre key={index} className="max-w-full overflow-x-auto rounded-lg p-3 text-[11px] leading-5"><code>{block.value}</code></pre>;
    if (block.kind === "heading") { const Tag = (`h${Math.min(6, Math.max(1, block.level || 3))}`) as keyof JSX.IntrinsicElements; return <Tag key={index} className="font-bold leading-7" dangerouslySetInnerHTML={{ __html: inline(block.value) }} />; }
    if (block.kind === "ul" || block.kind === "ol") { const Tag = block.kind; return <Tag key={index} className="space-y-1 ps-5" dangerouslySetInnerHTML={{ __html: block.value.split("\n").map((item: string) => `<li>${inline(item)}</li>`).join("") }} />; }
    if (block.kind === "table") return <div key={index} className="max-w-full overflow-x-auto rounded-lg border border-[var(--border-subtle)]" dir="rtl"><table className="min-w-full border-collapse text-[11px] leading-6"><thead><tr>{block.table.headers.map((cell: string, i: number) => <th key={i} className="border-b border-[var(--border-subtle)] px-3 py-2 text-start font-bold" dangerouslySetInnerHTML={{ __html: inline(cell) }} />)}</tr></thead><tbody>{block.table.rows.map((row: string[], ri: number) => <tr key={ri}>{block.table.headers.map((_: string, i: number) => <td key={i} className="border-b border-[var(--border-subtle)] px-3 py-2" dangerouslySetInnerHTML={{ __html: inline(row[i] || "") }} />)}</tr>)}</tbody></table></div>;
    return <p key={index} className="whitespace-pre-wrap leading-7" dangerouslySetInnerHTML={{ __html: inline(block.value) }} />;
  })}</div>;
}
