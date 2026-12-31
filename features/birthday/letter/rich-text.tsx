import { Fragment, type ReactNode } from "react";

/**
 * Shows plain text with blank lines as paragraphs, **bold** and *italic*.
 * It builds elements, never HTML, so nothing in a letter can run as code.
 */
export function RichText({ text }: { text: string }) {
  return text
    .trim()
    .split(/\n{2,}/)
    .map((paragraph, index) => (
      <p key={index} className="whitespace-pre-line">
        {inline(paragraph)}
      </p>
    ));
}

function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/).map((part, index) => {
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
