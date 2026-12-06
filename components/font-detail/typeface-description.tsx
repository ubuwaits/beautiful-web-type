"use client";

import { useRef } from "react";

import { useTextFit } from "@/components/typography/use-text-fit";

function balanceDescription(root: HTMLDivElement) {
  root.style.height = "";
  root.style.columnFill = "";
  root.querySelector("[data-column-start]")?.removeAttribute("data-column-start");
  const style = getComputedStyle(root);
  if (style.columnCount !== "2") return;

  // Measure uninterrupted paragraphs at the browser's actual column width.
  const column = root.firstElementChild?.getClientRects()[0];
  if (!column?.width) return;
  const lineHeight = parseFloat(style.lineHeight);
  root.style.width = column.width + "px";
  root.style.columnCount = "auto";
  const boxes = Array.from(root.children, p => p.getBoundingClientRect());
  root.style.width = "";
  root.style.columnCount = "";
  const top = boxes[0].top;
  const bottom = boxes[boxes.length - 1].bottom;
  const midpoint = (top + bottom) / 2;

  // Visit legal breaks in reading order. The first left-heavy one is the closest.
  for (const [index, box] of boxes.entries()) {
    if (index > 0 && boxes[index - 1].bottom - top >= bottom - box.top) {
      // The gap between paragraphs disappears at a column boundary.
      root.children[index].setAttribute("data-column-start", "");
      return;
    }

    const lines = Math.round(box.height / lineHeight);
    const linesBeforeBreak = Math.max(2, Math.ceil((midpoint - box.top) / lineHeight));
    if (lines - linesBeforeBreak >= 2) {
      const height = box.top - top + linesBeforeBreak * lineHeight;
      root.style.height = height + "px";
      root.style.columnFill = "auto";
      return;
    }
  }
}

export function TypefaceDescription({ description }: { description: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const paragraphs = description.split(/\n\s*\n/);
  useTextFit(ref, balanceDescription);

  return (
    <div ref={ref} className="typeface-description col-span-12 min-w-0 text-base leading-7 min-[721px]:col-span-8 min-[721px]:col-start-3 min-[1105px]:columns-2 min-[721px]:text-xl min-[721px]:leading-8 gap-x-12 [&_code]:[font:inherit] [&_p]:text-pretty [&_p]:[orphans:2] [&_p]:[widows:2]">
      {paragraphs.map((paragraph, index) => (
        <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
      ))}
    </div>
  );
}
