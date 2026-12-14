import { memo, useId, useState, type ReactNode } from "react";
import { Check, Rotate } from "@/folio/components/icons";
import { ResumeThumbnail } from "@/folio/components/resume/resume-thumbnail";
import {
  TEMPLATE_CATEGORIES,
  TEMPLATES,
} from "@/folio/components/resume/templates/registry";
import {
  ACCENT_SWATCHES,
  DEFAULT_METRICS,
  FONT_OPTIONS,
  PAPER_OPTIONS,
  SPACING_OPTIONS,
} from "@/folio/lib/resume/design-options";
import { sampleWithDesign } from "@/folio/lib/resume/sample";
import {
  applySpacingPreset,
  resetMetrics,
  resetStyle,
  updateDesign,
  updateMetrics,
  updateStyle,
} from "@/folio/lib/resume/store";
import type {
  Design,
  FontId,
  StyleOptions,
  TemplateCategory,
  TemplateId,
} from "@/folio/lib/resume/types";
import { OptionGrid, Segmented, SliderField } from "./fields";

function PanelCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-line bg-surface shadow-[0_1px_2px_rgba(29,27,24,0.04)]">
      <header className="flex items-center justify-between gap-3 border-b border-line/80 px-4 py-2.5">
        <h2 className="text-sm font-semibold tracking-tight text-ink">
          {title}
        </h2>
        {action}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

// Thumbnails use the sample resume so typing in the content panel doesn't
// re-render every one of them.
const TemplateOption = memo(function TemplateOption({
  id,
  name,
  accent,
  font,
  selected,
}: {
  id: TemplateId;
  name: string;
  accent: string;
  font: FontId;
  selected: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => updateDesign({ template: id })}
      className="group flex flex-col items-center gap-1.5"
    >
      <span
        className={`relative block overflow-hidden rounded-[4px] ring-offset-2 ring-offset-surface transition-all duration-150 ${
          selected
            ? "ring-2 ring-accent"
            : "ring-1 ring-line-strong group-hover:ring-ink"
        }`}
      >
        <ResumeThumbnail
          resume={sampleWithDesign({ template: id, accent, font })}
          width={106}
        />
        {selected && (
          <span className="absolute top-1.5 right-1.5 inline-flex size-5 items-center justify-center rounded-[3px] bg-accent text-white">
            <Check className="size-3.5" />
          </span>
        )}
      </span>
      <span
        className={`text-xs ${selected ? "font-semibold text-ink" : "text-ink-muted"}`}
      >
        {name}
      </span>
    </button>
  );
});

export function TemplatesPanel({ design }: { design: Design }) {
  const [category, setCategory] = useState<"all" | TemplateCategory>("all");
  const visible =
    category === "all"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === category);

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter templates by category"
      >
        {TEMPLATE_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat.id)}
              className={`h-8 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-md border border-line bg-surface p-4">
        <div className="grid grid-cols-3 gap-x-3 gap-y-4">
          {visible.map((t) => (
            <TemplateOption
              key={t.id}
              id={t.id}
              name={t.name}
              accent={design.accent}
              font={design.font}
              selected={design.template === t.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AccentPicker({ accent }: { accent: string }) {
  const customId = useId();
  const isCustom = !ACCENT_SWATCHES.some(
    (s) => s.value === accent.toLowerCase(),
  );
  return (
    <div className="flex flex-wrap items-center gap-2">
      {ACCENT_SWATCHES.map((swatch) => {
        const selected = swatch.value === accent.toLowerCase();
        return (
          <button
            key={swatch.value}
            type="button"
            aria-label={swatch.name}
            title={swatch.name}
            aria-pressed={selected}
            onClick={() => updateDesign({ accent: swatch.value })}
            className={`inline-flex size-8 items-center justify-center rounded-md text-white ring-offset-2 ring-offset-surface transition-shadow ${
              selected
                ? "ring-2 ring-ink"
                : "hover:ring-2 hover:ring-line-strong"
            }`}
            style={{ backgroundColor: swatch.value }}
          >
            {selected && <Check className="size-3.5" />}
          </button>
        );
      })}
      <label
        htmlFor={customId}
        className={`relative inline-flex h-8 items-center gap-2 rounded-md border pr-2.5 pl-1 text-xs font-medium transition-colors ${
          isCustom
            ? "border-ink bg-paper text-ink"
            : "border-line-strong text-ink-muted hover:border-ink hover:text-ink"
        }`}
      >
        <span
          className="size-6 rounded-[4px] border border-black/10"
          style={{
            backgroundColor: isCustom ? accent : undefined,
            backgroundImage: isCustom
              ? undefined
              : "conic-gradient(#d9381e, #7a5200, #2f5d46, #0f5e63, #1f3a5f, #6b3a5b, #d9381e)",
          }}
          aria-hidden
        />
        Custom
        <input
          id={customId}
          type="color"
          value={accent}
          onChange={(e) => updateDesign({ accent: e.target.value })}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </label>
    </div>
  );
}

function FontPicker({ font }: { font: FontId }) {
  const name = `font-${useId()}`;
  return (
    <fieldset>
      <legend className="sr-only">Typeface</legend>
      <div className="grid grid-cols-2 gap-2">
        {FONT_OPTIONS.map((option) => (
          <label
            key={option.id}
            className="relative flex h-10 items-center justify-between rounded-md border border-line px-3 text-sm transition-colors duration-150 hover:border-line-strong has-checked:border-ink has-checked:bg-paper has-focus-visible:outline-2 has-focus-visible:outline-accent"
            style={{ fontFamily: option.cssVar }}
          >
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={font === option.id}
              onChange={() => updateDesign({ font: option.id })}
              className="sr-only"
            />
            <span className="truncate">{option.label}</span>
            <span className="ml-2 flex shrink-0 items-center gap-1.5">
              <span className="font-mono text-[0.65rem] text-ink-muted uppercase">
                {option.category}
              </span>
              {font === option.id && <Check className="size-3.5 text-accent" />}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function LayoutPanel({ design }: { design: Design }) {
  const metrics = { ...DEFAULT_METRICS, ...design.metrics };
  return (
    <div className="space-y-4">
      <PanelCard
        title="Spacing & margins"
        action={
          <button
            type="button"
            onClick={resetMetrics}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2 text-xs font-medium text-ink-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Rotate className="size-3" />
            Reset
          </button>
        }
      >
        <div className="space-y-4">
          <Segmented
            legend="Quick preset"
            name="spacing-preset"
            value={design.spacing}
            options={SPACING_OPTIONS}
            onChange={applySpacingPreset}
          />
          <div className="space-y-3.5 pt-1">
            <SliderField
              label="Font size"
              value={metrics.fontSize}
              min={8}
              max={12.5}
              step={0.25}
              unit="pt"
              onChange={(fontSize) => updateMetrics({ fontSize })}
            />
            <SliderField
              label="Line height"
              value={metrics.lineHeight}
              min={1.1}
              max={1.9}
              step={0.05}
              onChange={(lineHeight) => updateMetrics({ lineHeight })}
            />
            <SliderField
              label="Left & right margin"
              value={metrics.marginX}
              min={8}
              max={26}
              step={1}
              unit="mm"
              onChange={(marginX) => updateMetrics({ marginX })}
            />
            <SliderField
              label="Top & bottom margin"
              value={metrics.marginY}
              min={8}
              max={26}
              step={1}
              unit="mm"
              onChange={(marginY) => updateMetrics({ marginY })}
            />
            <SliderField
              label="Section spacing"
              value={metrics.sectionGap}
              min={0.5}
              max={2.4}
              step={0.1}
              unit="em"
              onChange={(sectionGap) => updateMetrics({ sectionGap })}
            />
            <SliderField
              label="Entry spacing"
              value={metrics.entryGap}
              min={0.3}
              max={1.8}
              step={0.1}
              unit="em"
              onChange={(entryGap) => updateMetrics({ entryGap })}
            />
            <SliderField
              label="Inline gap"
              value={metrics.inlineGap}
              min={0.3}
              max={1.6}
              step={0.05}
              unit="em"
              onChange={(inlineGap) => updateMetrics({ inlineGap })}
            />
          </div>
          <Segmented
            legend="Paper size"
            name="paper"
            value={design.paper}
            options={PAPER_OPTIONS}
            onChange={(paper) => updateDesign({ paper })}
          />
        </div>
      </PanelCard>

      <PanelCard title="Accent color">
        <AccentPicker accent={design.accent} />
        <p className="mt-3 text-xs text-ink-muted">
          Darker swatches keep 4.5:1+ contrast on sidebar and header banner
          templates.
        </p>
      </PanelCard>

      <PanelCard title="Typeface">
        <FontPicker font={design.font} />
      </PanelCard>
    </div>
  );
}

export function StylePanel({ style }: { style: StyleOptions }) {
  const set =
    <K extends keyof StyleOptions>(key: K) =>
    (value: StyleOptions[K]) =>
      updateStyle({ [key]: value } as Partial<StyleOptions>);

  return (
    <div className="space-y-4">
      <PanelCard
        title="Header"
        action={
          <button
            type="button"
            onClick={resetStyle}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2 text-xs font-medium text-ink-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Rotate className="size-3" />
            Reset all
          </button>
        }
      >
        <div className="space-y-3.5">
          <Segmented
            legend="Alignment"
            name="header-align"
            value={style.headerAlign}
            options={[
              { id: "template", label: "Template" },
              { id: "left", label: "Left" },
              { id: "center", label: "Center" },
              { id: "right", label: "Right" },
            ]}
            onChange={set("headerAlign")}
          />
          <Segmented
            legend="Name size"
            name="name-size"
            value={style.nameSize}
            options={[
              { id: "small", label: "S" },
              { id: "medium", label: "M" },
              { id: "large", label: "L" },
              { id: "xlarge", label: "XL" },
            ]}
            onChange={set("nameSize")}
          />
          <Segmented
            legend="Name weight"
            name="name-weight"
            value={style.nameWeight}
            options={[
              { id: "normal", label: "Normal" },
              { id: "semibold", label: "Semibold" },
              { id: "bold", label: "Bold" },
            ]}
            onChange={set("nameWeight")}
          />
          <Segmented
            legend="Job title position"
            name="title-position"
            value={style.titlePosition}
            options={[
              { id: "below", label: "Below name" },
              { id: "inline", label: "Same line" },
            ]}
            onChange={set("titlePosition")}
          />
        </div>
      </PanelCard>

      <PanelCard title="Contact details">
        <div className="space-y-3.5">
          <OptionGrid
            legend="Display"
            name="contact-display"
            columns={2}
            value={
              style.contactDisplay ??
              (style.contactIcons ? "icons-text" : "text")
            }
            options={[
              { id: "text", label: "Text" },
              { id: "icons-text", label: "Icon + text" },
              { id: "links-icons", label: "Links as icons" },
              { id: "icons-only", label: "Icons only" },
            ]}
            onChange={(value) =>
              updateStyle({
                contactDisplay: value,
                contactIcons: value !== "text",
              })
            }
          />
          <Segmented
            legend="Layout"
            name="contact-layout"
            value={style.contactLayout}
            options={[
              { id: "template", label: "Template" },
              { id: "inline", label: "Inline" },
              { id: "stacked", label: "Stacked" },
            ]}
            onChange={set("contactLayout")}
          />
          <OptionGrid
            legend="Separator between inline items"
            name="contact-separator"
            value={style.contactSeparator}
            columns={3}
            options={[
              { id: "space", label: "Space" },
              { id: "dot", label: "Dot ·" },
              { id: "bar", label: "Bar |" },
              { id: "bullet", label: "Bullet •" },
              { id: "slash", label: "Slash /" },
            ]}
            onChange={set("contactSeparator")}
          />
        </div>
      </PanelCard>

      <PanelCard title="Section headings">
        <div className="space-y-3.5">
          <OptionGrid
            legend="Decoration"
            name="heading-style"
            value={style.headingStyle}
            columns={3}
            options={[
              { id: "template", label: "Template" },
              { id: "plain", label: "Plain" },
              { id: "underline", label: "Underline" },
              { id: "line", label: "Full line" },
              { id: "bar", label: "Accent bar" },
              { id: "pill", label: "Pill" },
            ]}
            onChange={set("headingStyle")}
          />
          <Segmented
            legend="Capitalization"
            name="heading-case"
            value={style.headingCase}
            options={[
              { id: "template", label: "Template" },
              { id: "upper", label: "Capitals" },
              { id: "as-typed", label: "As typed" },
            ]}
            onChange={set("headingCase")}
          />
          <Segmented
            legend="Heading size"
            name="heading-size"
            value={style.headingSize}
            options={[
              { id: "small", label: "Small" },
              { id: "medium", label: "Medium" },
              { id: "large", label: "Large" },
            ]}
            onChange={set("headingSize")}
          />
        </div>
      </PanelCard>

      <PanelCard title="Entries">
        <div className="space-y-3.5">
          <Segmented
            legend="Lead with"
            name="title-order"
            value={style.titleOrder}
            options={[
              { id: "title-first", label: "Role or degree" },
              { id: "org-first", label: "Employer or school" },
            ]}
            onChange={set("titleOrder")}
          />
          <Segmented
            legend="Employer and school"
            name="org-placement"
            value={style.orgPlacement}
            options={[
              { id: "below", label: "Own line" },
              { id: "beside", label: "Same line" },
            ]}
            onChange={set("orgPlacement")}
          />
          <Segmented
            legend="City / location"
            name="location-placement"
            value={style.locationPlacement}
            options={[
              { id: "below", label: "Own line" },
              { id: "inline", label: "Same line" },
            ]}
            onChange={set("locationPlacement")}
          />
          <Segmented
            legend="Subtitle style"
            name="subtitle-style"
            value={style.subtitleStyle}
            options={[
              { id: "normal", label: "Normal" },
              { id: "italic", label: "Italic" },
              { id: "bold", label: "Bold" },
            ]}
            onChange={set("subtitleStyle")}
          />
          <Segmented
            legend="Dates"
            name="date-placement"
            value={style.datePlacement}
            options={[
              { id: "template", label: "Template" },
              { id: "right", label: "Right" },
              { id: "below", label: "Below title" },
            ]}
            onChange={set("datePlacement")}
          />
          <OptionGrid
            legend="Bullet points"
            name="bullet"
            value={style.bullet}
            columns={3}
            options={[
              { id: "dot", label: "• Dot" },
              { id: "square", label: "▪ Square" },
              { id: "dash", label: "– Dash" },
              { id: "arrow", label: "› Arrow" },
              { id: "none", label: "None" },
            ]}
            onChange={set("bullet")}
          />
        </div>
      </PanelCard>

      <PanelCard title="Skills & languages">
        <div className="space-y-3.5">
          <OptionGrid
            legend="Skills layout"
            name="skills-layout"
            value={style.skillsLayout}
            columns={3}
            options={[
              { id: "template", label: "Template" },
              { id: "single-line", label: "Single line" },
              { id: "bullets", label: "Bullets" },
              { id: "bullet-line", label: "Bullet line" },
              { id: "inline", label: "Grouped" },
              { id: "block", label: "Stacked" },
              { id: "tags", label: "Tags" },
              { id: "grid", label: "2-Col grid" },
            ]}
            onChange={set("skillsLayout")}
          />
          <Segmented
            legend="Skills grouping"
            name="skills-groups"
            value={style.skillsShowGroups ? "grouped" : "flat"}
            options={[
              { id: "grouped", label: "Show groups" },
              { id: "flat", label: "Skills only" },
            ]}
            onChange={(value) =>
              updateStyle({ skillsShowGroups: value === "grouped" })
            }
          />
          <Segmented
            legend="Skills separator"
            name="skills-separator"
            value={style.skillsSeparator}
            options={[
              { id: "comma", label: "Comma ," },
              { id: "dot", label: "Dot ·" },
              { id: "bar", label: "Bar |" },
            ]}
            onChange={set("skillsSeparator")}
          />
          <Segmented
            legend="Languages"
            name="languages-layout"
            value={style.languagesLayout}
            options={[
              { id: "block", label: "Lines" },
              { id: "inline", label: "Single line" },
              { id: "bullets", label: "Bullets" },
              { id: "tags", label: "Tags" },
            ]}
            onChange={set("languagesLayout")}
          />
        </div>
      </PanelCard>

      <p className="px-1 text-xs text-ink-muted">
        “Template” keeps each template’s default. Chronicle and Trail preserve
        their date column and timeline structure.
      </p>
    </div>
  );
}
