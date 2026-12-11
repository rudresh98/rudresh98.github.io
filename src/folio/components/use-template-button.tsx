import { useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { updateDesign } from "@/folio/lib/resume/store";
import type { Design } from "@/folio/lib/resume/types";

export function UseTemplateButton({
  design,
  className,
  children,
}: {
  /** Applied to the saved resume before opening the editor. */
  design: Partial<Design>;
  className?: string;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        updateDesign(design);
        navigate({ to: "/resume-builder/editor" });
      }}
    >
      {children}
    </button>
  );
}
