import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, X } from "@/folio/components/icons";

export type TourPlacement = "top" | "bottom" | "left" | "right";

export interface TourStep {
  target: string;
  title: string;
  description: string;
  placement?: TourPlacement;
  beforeShow?: () => void;
}

interface OnboardingTourProps {
  steps: TourStep[];
  open: boolean;
  onClose: () => void;
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TooltipLayout {
  top: number;
  left: number;
  placement: TourPlacement | null;
  arrowOffset: number;
}

const SPOTLIGHT_PADDING = 6;
const TOOLTIP_GAP = 16;
const VIEWPORT_MARGIN = 16;
const ARROW_EDGE_INSET = 24;

function computeTooltipPosition(
  target: Rect | null,
  tooltipWidth: number,
  tooltipHeight: number,
  preferred: TourPlacement = "bottom",
): TooltipLayout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (!target) {
    return {
      top: Math.max(VIEWPORT_MARGIN, (vh - tooltipHeight) / 2),
      left: Math.max(VIEWPORT_MARGIN, (vw - tooltipWidth) / 2),
      placement: null,
      arrowOffset: 0,
    };
  }

  const paddedTop = target.top - SPOTLIGHT_PADDING;
  const paddedLeft = target.left - SPOTLIGHT_PADDING;
  const paddedRight = target.left + target.width + SPOTLIGHT_PADDING;
  const paddedBottom = target.top + target.height + SPOTLIGHT_PADDING;

  const candidates: Record<
    TourPlacement,
    { top: number; left: number; fits: boolean }
  > = {
    bottom: {
      top: paddedBottom + TOOLTIP_GAP,
      left: target.left + target.width / 2 - tooltipWidth / 2,
      fits: paddedBottom + TOOLTIP_GAP + tooltipHeight + VIEWPORT_MARGIN <= vh,
    },
    top: {
      top: paddedTop - TOOLTIP_GAP - tooltipHeight,
      left: target.left + target.width / 2 - tooltipWidth / 2,
      fits: paddedTop - TOOLTIP_GAP - tooltipHeight >= VIEWPORT_MARGIN,
    },
    right: {
      top: target.top + target.height / 2 - tooltipHeight / 2,
      left: paddedRight + TOOLTIP_GAP,
      fits: paddedRight + TOOLTIP_GAP + tooltipWidth + VIEWPORT_MARGIN <= vw,
    },
    left: {
      top: target.top + target.height / 2 - tooltipHeight / 2,
      left: paddedLeft - TOOLTIP_GAP - tooltipWidth,
      fits: paddedLeft - TOOLTIP_GAP - tooltipWidth >= VIEWPORT_MARGIN,
    },
  };

  const order: TourPlacement[] = [
    preferred,
    ...(["bottom", "right", "left", "top"] as const).filter(
      (p) => p !== preferred,
    ),
  ];

  const chosen = order.find((p) => candidates[p].fits) ?? preferred;
  const raw = candidates[chosen];

  const top = Math.min(
    Math.max(raw.top, VIEWPORT_MARGIN),
    vh - tooltipHeight - VIEWPORT_MARGIN,
  );
  const left = Math.min(
    Math.max(raw.left, VIEWPORT_MARGIN),
    vw - tooltipWidth - VIEWPORT_MARGIN,
  );

  const targetCenterX = target.left + target.width / 2;
  const targetCenterY = target.top + target.height / 2;

  const arrowOffset =
    chosen === "top" || chosen === "bottom"
      ? Math.min(
          Math.max(targetCenterX - left, ARROW_EDGE_INSET),
          tooltipWidth - ARROW_EDGE_INSET,
        )
      : Math.min(
          Math.max(targetCenterY - top, ARROW_EDGE_INSET),
          tooltipHeight - ARROW_EDGE_INSET,
        );

  return { top, left, placement: chosen, arrowOffset };
}

export function OnboardingTour({ steps, open, onClose }: OnboardingTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [tooltipLayout, setTooltipLayout] = useState<TooltipLayout>({
    top: VIEWPORT_MARGIN,
    left: VIEWPORT_MARGIN,
    placement: null,
    arrowOffset: 0,
  });
  const tooltipRef = useRef<HTMLDivElement>(null);
  const maskId = useId();

  const currentStep = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  // Reset to step 0 when closing.
  const handleClose = useCallback(() => {
    setStepIndex(0);
    onClose();
  }, [onClose]);

  const measureTarget = useCallback(() => {
    if (!open || !currentStep) return;
    const el = document.querySelector<HTMLElement>(currentStep.target);
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setTargetRect(null);
      return;
    }

    setTargetRect({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  }, [open, currentStep]);

  // Run beforeShow hook and measure after layout settles.
  useEffect(() => {
    if (!open || !currentStep) return;
    currentStep.beforeShow?.();

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(currentStep.target);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
      }
      raf2 = requestAnimationFrame(measureTarget);
    });

    window.addEventListener("resize", measureTarget);
    window.addEventListener("scroll", measureTarget, {
      capture: true,
      passive: true,
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.removeEventListener("resize", measureTarget);
      window.removeEventListener("scroll", measureTarget, { capture: true });
    };
  }, [open, currentStep, measureTarget]);

  // Position tooltip whenever targetRect or step changes.
  useLayoutEffect(() => {
    if (!open || !currentStep) return;
    const node = tooltipRef.current;
    const width = node?.offsetWidth ?? 340;
    const height = node?.offsetHeight ?? 200;
    setTooltipLayout(
      computeTooltipPosition(targetRect, width, height, currentStep.placement),
    );
  }, [open, currentStep, targetRect]);

  const handleNext = useCallback(() => {
    if (isLast) {
      handleClose();
    } else {
      setStepIndex((i) => Math.min(i + 1, steps.length - 1));
    }
  }, [isLast, handleClose, steps.length]);

  const handleBack = useCallback(() => {
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleBack();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose, handleNext, handleBack]);

  if (!open || !currentStep) return null;

  const cutout = targetRect
    ? {
        x: Math.max(0, targetRect.left - SPOTLIGHT_PADDING),
        y: Math.max(0, targetRect.top - SPOTLIGHT_PADDING),
        w: targetRect.width + SPOTLIGHT_PADDING * 2,
        h: targetRect.height + SPOTLIGHT_PADDING * 2,
      }
    : null;

  return (
    <div className="fixed inset-0 z-50 print:hidden" aria-live="polite">
      {/* Backdrop with SVG spotlight cutout */}
      <svg
        className="fixed inset-0 size-full"
        aria-hidden="true"
        onClick={handleClose}
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {cutout ? (
              <rect
                x={cutout.x}
                y={cutout.y}
                width={cutout.w}
                height={cutout.h}
                rx={8}
                fill="black"
              />
            ) : null}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(29, 27, 24, 0.58)"
          mask={`url(#${maskId})`}
        />
      </svg>

      {/* Crisp spotlight ring */}
      {cutout ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-lg ring-2 ring-accent transition-all duration-200"
          style={{
            top: cutout.y,
            left: cutout.x,
            width: cutout.w,
            height: cutout.h,
          }}
        />
      ) : null}

      {/* Popover card */}
      <div
        ref={tooltipRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-step-title"
        className="fixed z-10 w-[min(360px,calc(100vw-32px))] rounded-lg border border-line-strong bg-surface p-5 shadow-2xl transition-all duration-200"
        style={{
          top: tooltipLayout.top,
          left: tooltipLayout.left,
        }}
      >
        {/* Directional pointer arrow toward the spotlighted target */}
        {tooltipLayout.placement === "bottom" ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[7px] size-3.5 -translate-x-1/2 rotate-45 border-t border-l border-line-strong bg-surface"
            style={{ left: tooltipLayout.arrowOffset }}
          />
        ) : tooltipLayout.placement === "top" ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[7px] size-3.5 -translate-x-1/2 rotate-45 border-r border-b border-line-strong bg-surface"
            style={{ left: tooltipLayout.arrowOffset }}
          />
        ) : tooltipLayout.placement === "right" ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[7px] size-3.5 -translate-y-1/2 rotate-45 border-b border-l border-line-strong bg-surface"
            style={{ top: tooltipLayout.arrowOffset }}
          />
        ) : tooltipLayout.placement === "left" ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[7px] size-3.5 -translate-y-1/2 rotate-45 border-t border-r border-line-strong bg-surface"
            style={{ top: tooltipLayout.arrowOffset }}
          />
        ) : null}
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.7rem] font-medium tracking-[0.12em] text-accent uppercase">
            Step {String(stepIndex + 1).padStart(2, "0")} /{" "}
            {String(steps.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close tour"
            className="inline-flex size-6 items-center justify-center rounded text-ink-muted transition-colors hover:bg-paper-deep hover:text-ink"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <h2
          id="tour-step-title"
          className="mt-2.5 text-base font-semibold tracking-tight text-ink"
        >
          {currentStep.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {currentStep.description}
        </p>

        {/* Progress dots */}
        <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
          {steps.map((s, idx) => (
            <span
              key={s.target + idx}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === stepIndex
                  ? "w-5 bg-accent"
                  : idx < stepIndex
                    ? "w-1.5 bg-ink"
                    : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5">
          <button
            type="button"
            onClick={handleClose}
            className="text-xs font-medium text-ink-muted transition-colors hover:text-ink"
          >
            Skip tour
          </button>

          <div className="flex items-center gap-2">
            {!isFirst ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-line bg-paper px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                <ArrowLeft className="size-3.5" />
                Back
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink px-3.5 text-xs font-semibold text-paper transition-colors hover:bg-accent"
            >
              {isLast ? "Done" : "Next"}
              {!isLast ? <ArrowRight className="size-3.5" /> : null}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
