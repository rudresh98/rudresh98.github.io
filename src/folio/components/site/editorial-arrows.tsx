import type { SVGProps } from "react";

type ArrowProps = SVGProps<SVGSVGElement>;

/** Curved proofreader arrow sweeping down-right toward a CTA button. */
export function CurvedCtaArrow(props: ArrowProps) {
  return (
    <svg
      viewBox="0 0 88 46"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 8C24 6 48 12 76 34" />
      <path d="M64 35.5 78 35.5 74.5 22" />
    </svg>
  );
}

/** Graceful curved pointer arrow pointing left into the hero resume specimen. */
export function SpecimenPointerLeft(props: ArrowProps) {
  return (
    <svg
      viewBox="0 0 64 34"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M60 6C44 6 24 12 8 24" />
      <path d="M18 25.5 6.5 25 10.5 14" />
    </svg>
  );
}

/** Graceful curved pointer arrow pointing right into the hero resume specimen. */
export function SpecimenPointerRight(props: ArrowProps) {
  return (
    <svg
      viewBox="0 0 64 34"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 28C20 26 40 20 56 8" />
      <path d="M46 6.5 57.5 7 53.5 18" />
    </svg>
  );
}

/** Flowing step-to-step connector arrow for the workflow strip. */
export function StepFlowArrow(props: ArrowProps) {
  return (
    <svg
      viewBox="0 0 40 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M2 10C12 4 24 4 36 8.5" />
      <path d="M29.5 3.5 37 8.8 30 13" />
    </svg>
  );
}

/** Hand-drawn underline swoop for display emphasis. */
export function EditorialUnderline(props: ArrowProps) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      aria-hidden="true"
      preserveAspectRatio="none"
      {...props}
    >
      <path d="M3 10.5C56 3.5 144 2.5 217 8.5" />
    </svg>
  );
}
