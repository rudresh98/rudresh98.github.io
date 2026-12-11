import { useId, useState, type ReactNode } from "react";
import {
  ChevronDown,
  Eye,
  EyeOff,
  Grip,
  Plus,
  Trash,
} from "@/folio/components/icons";
import { initials } from "@/folio/components/resume/templates/shared";
import {
  addCustomSection,
  removeCustomSection,
  setResume,
  updateCustomEntries,
} from "@/folio/lib/resume/store";
import {
  customIdOf,
  CUSTOM_SECTION_PRESETS,
  isCustomKey,
} from "@/folio/lib/resume/sections";
import type {
  Basics,
  CustomEntry,
  CustomSectionKey,
  ListSectionKey,
  ListSections,
  ProfileLink,
  ProfilePlatform,
  Resume,
  SectionKey,
} from "@/folio/lib/resume/types";
import { IconButton, TextArea, TextField } from "./fields";
import {
  ADD_LABELS,
  CUSTOM_ENTRY_FIELDS,
  SECTION_FIELDS,
  customEntryRow,
  emptyCustomEntry,
  emptyEntry,
  entryLabel,
  entryRow,
  sectionGist,
  type EditableField,
} from "./section-fields";
import { SortStatus, useSortable, type SortHandleProps } from "./sortable";

const BULLET_HELP = "Start a line with “-” to format it as a bullet point.";

function move<A extends unknown[]>(items: A, index: number, delta: number): A {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;
  const next = items.slice() as A;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function updateBasics(patch: Partial<Basics>) {
  setResume((r) => ({ ...r, basics: { ...r.basics, ...patch } }));
}

function updateList<K extends ListSectionKey>(
  key: K,
  fn: (items: ListSections[K]) => ListSections[K],
) {
  setResume((r) => ({
    ...r,
    sections: { ...r.sections, [key]: fn(r.sections[key]) },
  }));
}

function Collapsible({
  id,
  open,
  children,
}: {
  id: string;
  open: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      aria-hidden={!open}
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function Card({
  active = false,
  children,
}: {
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border bg-surface shadow-[0_1px_2px_rgba(29,27,24,0.04)] transition-all duration-150 ${
        active
          ? "border-ink/35 shadow-[0_6px_18px_-12px_rgba(29,27,24,0.22)]"
          : "border-line"
      }`}
    >
      {children}
    </div>
  );
}

const PLATFORM_OPTIONS: {
  id: ProfilePlatform;
  label: string;
  placeholder: string;
}[] = [
  { id: "portfolio", label: "Portfolio", placeholder: "yourportfolio.com" },
  { id: "github", label: "GitHub", placeholder: "github.com/you" },
  { id: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/you" },
  { id: "x", label: "X / Twitter", placeholder: "x.com/you" },
  { id: "dribbble", label: "Dribbble", placeholder: "dribbble.com/you" },
  { id: "behance", label: "Behance", placeholder: "behance.net/you" },
  { id: "medium", label: "Medium", placeholder: "medium.com/@you" },
  { id: "youtube", label: "YouTube", placeholder: "youtube.com/@you" },
  {
    id: "stackoverflow",
    label: "Stack Overflow",
    placeholder: "stackoverflow.com/users/...",
  },
  { id: "kaggle", label: "Kaggle", placeholder: "kaggle.com/you" },
  { id: "other", label: "Other app / link", placeholder: "yourapp.com/you" },
];

function createLinkId() {
  return `lnk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function PersonalDetails({ basics }: { basics: Basics }) {
  const [open, setOpen] = useState(true);
  const bodyId = useId();
  const monogram = initials(basics.name) || "ME";
  const links = basics.links ?? [];

  const addLink = () => {
    const next: ProfileLink = { id: createLinkId(), platform: "x", url: "" };
    updateBasics({ links: [...links, next] });
  };

  const updateLink = (id: string, patch: Partial<ProfileLink>) => {
    updateBasics({
      links: links.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    });
  };

  const removeLink = (id: string) => {
    updateBasics({ links: links.filter((l) => l.id !== id) });
  };

  return (
    <Card active={open}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors hover:bg-paper/60"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-ink font-mono text-[0.7rem] font-medium tracking-wider text-paper"
          >
            {monogram}
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold tracking-tight text-ink">
              Personal details
            </h2>
            <p className="truncate text-xs text-ink-muted">
              {basics.name || "Add your name & contact info"}
              {basics.title ? ` · ${basics.title}` : ""}
            </p>
          </div>
        </div>
        <ChevronDown
          className={`size-4 shrink-0 text-ink-muted transition-transform duration-150 ${
            open ? "" : "-rotate-90"
          }`}
        />
      </button>

      <Collapsible id={bodyId} open={open}>
        <div className="grid grid-cols-2 gap-3 border-t border-line/80 p-4">
          <TextField
            className="col-span-2"
            label="Full name"
            value={basics.name}
            autoComplete="name"
            placeholder="Your name"
            onChange={(name) => updateBasics({ name })}
          />
          <TextField
            className="col-span-2"
            label="Professional title"
            value={basics.title}
            placeholder="Senior Product Designer"
            onChange={(title) => updateBasics({ title })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="Email"
            type="email"
            autoComplete="email"
            value={basics.email}
            onChange={(email) => updateBasics({ email })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="Phone"
            type="tel"
            autoComplete="tel"
            value={basics.phone}
            onChange={(phone) => updateBasics({ phone })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="Location"
            value={basics.location}
            placeholder="City, Country"
            onChange={(location) => updateBasics({ location })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="Portfolio / Website"
            value={basics.website}
            placeholder="yoursite.com"
            onChange={(website) => updateBasics({ website })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="LinkedIn"
            value={basics.linkedin}
            placeholder="linkedin.com/in/you"
            onChange={(linkedin) => updateBasics({ linkedin })}
          />
          <TextField
            className="col-span-2 sm:col-span-1"
            label="GitHub"
            value={basics.github ?? ""}
            placeholder="github.com/you"
            onChange={(github) => updateBasics({ github })}
          />

          <div className="col-span-2 mt-1 border-t border-line/70 pt-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[0.72rem] font-medium text-ink-muted">
                Other links &amp; apps
              </span>
              <button
                type="button"
                onClick={addLink}
                className="inline-flex items-center gap-1 rounded-md border border-dashed border-line-strong px-2 py-1 text-[0.72rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-deep"
              >
                <Plus className="size-3 text-accent" />
                Add link
              </button>
            </div>
            {links.length > 0 ? (
              <div className="space-y-2">
                {links.map((link) => {
                  const meta =
                    PLATFORM_OPTIONS.find((p) => p.id === link.platform) ??
                    PLATFORM_OPTIONS[0];
                  return (
                    <div key={link.id} className="flex items-center gap-1.5">
                      <select
                        aria-label="Platform"
                        value={link.platform}
                        onChange={(e) =>
                          updateLink(link.id, {
                            platform: e.target.value as ProfilePlatform,
                          })
                        }
                        className="h-[34px] w-[124px] shrink-0 rounded-md border border-line bg-paper/75 px-2 text-xs text-ink outline-none transition-colors focus:border-accent focus:bg-surface focus:ring-2 focus:ring-accent/15"
                      >
                        {PLATFORM_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        aria-label={`${meta.label} URL`}
                        value={link.url}
                        placeholder={meta.placeholder}
                        onChange={(e) =>
                          updateLink(link.id, { url: e.target.value })
                        }
                        className="h-[34px] min-w-0 flex-1 rounded-md border border-line bg-paper/75 px-2.5 text-[0.8125rem] text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-accent focus:bg-surface focus:ring-2 focus:ring-accent/15"
                      />
                      <IconButton
                        label={`Remove ${meta.label}`}
                        tone="danger"
                        onClick={() => removeLink(link.id)}
                      >
                        <Trash className="size-3.5" />
                      </IconButton>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </Collapsible>
    </Card>
  );
}

/** Lifted look for the row being dragged. */
const DRAGGING_ROW =
  "relative z-10 shadow-[0_18px_32px_-18px_rgba(29,27,24,0.5)] ring-1 ring-ink/15";

/** Grip that drags its row, or moves it with the arrow keys once focused. */
function DragHandle({
  label,
  small = false,
  ...props
}: SortHandleProps & { label: string; small?: boolean }) {
  return (
    <button
      type="button"
      aria-label={`Reorder ${label}`}
      title="Drag to reorder"
      {...props}
      className={`relative z-10 inline-flex shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink data-dragging:bg-paper-deep data-dragging:text-ink ${
        small ? "h-8 w-6" : "h-9 w-7"
      }`}
    >
      <Grip className={small ? "size-3.5" : "size-4"} />
    </button>
  );
}

function Disclosure({
  open,
  small = false,
}: {
  open: boolean;
  small?: boolean;
}) {
  return (
    <ChevronDown
      className={`pointer-events-none shrink-0 text-ink-muted transition-transform duration-150 ${
        small ? "size-3.5" : "size-4"
      } ${open ? "" : "-rotate-90"}`}
    />
  );
}

interface EntryRowProps {
  values: Record<string, string>;
  fields: EditableField[];
  /** Full name of the entry, for control labels. */
  label: string;
  title: string;
  meta: string;
  open: boolean;
  dragging: boolean;
  attach: (el: HTMLElement | null) => void;
  handle: SortHandleProps;
  onToggle: () => void;
  onSet: (field: string, value: string) => void;
  onRemove: () => void;
}

/** One row of a section's entry list. Shared by built-in and user-created sections. */
function EntryRow({
  values,
  fields,
  label,
  title,
  meta,
  open,
  dragging,
  attach,
  handle,
  onToggle,
  onSet,
  onRemove,
}: EntryRowProps) {
  const bodyId = useId();

  return (
    <li ref={attach} className={`bg-surface ${dragging ? DRAGGING_ROW : ""}`}>
      <div
        className={`relative flex items-center gap-0.5 py-1 pr-2.5 pl-1 transition-colors duration-150 ${
          open ? "bg-paper/70" : "hover:bg-paper/50"
        }`}
      >
        <DragHandle small label={label} {...handle} />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={onToggle}
          className="min-w-0 flex-1 rounded-sm py-1 pl-1 text-left after:absolute after:inset-0"
        >
          <span className="block truncate text-[0.8125rem] font-medium text-ink">
            {title}
          </span>
          {meta && (
            <span className="block truncate text-[0.72rem] text-ink-muted">
              {meta}
            </span>
          )}
        </button>
        <IconButton
          label={`Delete “${label}”`}
          tone="danger"
          className="relative z-10"
          onClick={onRemove}
        >
          <Trash className="size-3.5" />
        </IconButton>
        <Disclosure small open={open} />
      </div>
      <Collapsible id={bodyId} open={open}>
        <div className="grid grid-cols-2 gap-3 border-t border-line/70 p-3.5">
          {fields.map((field) =>
            field.multiline ? (
              <TextArea
                key={field.key}
                className="col-span-2"
                label={field.label}
                value={values[field.key] ?? ""}
                placeholder={field.placeholder}
                help={BULLET_HELP}
                onChange={(v) => onSet(field.key, v)}
              />
            ) : (
              <TextField
                key={field.key}
                className={
                  field.half ? "col-span-2 sm:col-span-1" : "col-span-2"
                }
                label={field.label}
                value={values[field.key] ?? ""}
                placeholder={field.placeholder}
                onChange={(v) => onSet(field.key, v)}
              />
            ),
          )}
        </div>
      </Collapsible>
    </li>
  );
}

/** A section's entries as one hairline-ruled list, closed by its add row. */
function EntryGroup({
  attachList,
  hintId,
  announcement,
  count,
  addLabel,
  onAdd,
  children,
}: {
  attachList: (el: HTMLElement | null) => void;
  hintId: string;
  announcement: string;
  count: number;
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
}) {
  return (
    <div className="overflow-clip rounded-md border border-line bg-surface">
      {count > 0 && (
        <ol ref={attachList} className="relative divide-y divide-line/70">
          {children}
        </ol>
      )}
      <button
        type="button"
        onClick={onAdd}
        className={`flex h-10 w-full items-center gap-2 pr-3 pl-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-accent-soft/50 hover:text-accent ${
          count > 0 ? "border-t border-line/70" : ""
        }`}
      >
        <Plus className="size-3.5 text-accent" />
        {addLabel}
      </button>
      <SortStatus hintId={hintId} announcement={announcement} />
    </div>
  );
}

function EntryList<K extends ListSectionKey>({
  sectionKey,
  items,
}: {
  sectionKey: K;
  items: ListSections[K];
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const labels = new Map<string, string>(
    items.map((entry) => [entry.id, entryLabel(sectionKey, entry)]),
  );
  const sort = useSortable({
    ids: items.map((entry) => entry.id),
    labelOf: (id) => labels.get(id) ?? "Entry",
    onMove: (index, delta) =>
      updateList(sectionKey, (list) => move(list, index, delta)),
  });

  const set = (id: string, field: string, value: string) =>
    updateList(
      sectionKey,
      (list) =>
        list.map((e) =>
          e.id === id ? { ...e, [field]: value } : e,
        ) as ListSections[K],
    );

  return (
    <EntryGroup
      attachList={sort.attachList}
      hintId={sort.hintId}
      announcement={sort.announcement}
      count={items.length}
      addLabel={ADD_LABELS[sectionKey]}
      onAdd={() => {
        const entry = emptyEntry(sectionKey);
        updateList(sectionKey, (list) => [...list, entry] as ListSections[K]);
        setOpenId(entry.id);
      }}
    >
      {items.map((entry) => {
        const { title, meta } = entryRow(sectionKey, entry);
        return (
          <EntryRow
            key={entry.id}
            values={entry as unknown as Record<string, string>}
            fields={SECTION_FIELDS[sectionKey]}
            label={labels.get(entry.id) ?? title}
            title={title}
            meta={meta}
            open={openId === entry.id}
            dragging={sort.draggingId === entry.id}
            attach={sort.attachRow(entry.id)}
            handle={sort.handleProps(entry.id)}
            onToggle={() =>
              setOpenId((id) => (id === entry.id ? null : entry.id))
            }
            onSet={(field, value) => set(entry.id, field, value)}
            onRemove={() =>
              updateList(
                sectionKey,
                (list) =>
                  list.filter((e) => e.id !== entry.id) as ListSections[K],
              )
            }
          />
        );
      })}
    </EntryGroup>
  );
}

/** Entry list for a user-created section. */
function CustomEntryList({ id, items }: { id: string; items: CustomEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const sort = useSortable({
    ids: items.map((entry) => entry.id),
    labelOf: (entryId) => {
      const entry = items.find((e) => e.id === entryId);
      return entry ? customEntryRow(entry).title : "Entry";
    },
    onMove: (index, delta) =>
      updateCustomEntries(id, (list) => move(list, index, delta)),
  });

  return (
    <EntryGroup
      attachList={sort.attachList}
      hintId={sort.hintId}
      announcement={sort.announcement}
      count={items.length}
      addLabel="Add entry"
      onAdd={() => {
        const entry = emptyCustomEntry();
        updateCustomEntries(id, (list) => [...list, entry]);
        setOpenId(entry.id);
      }}
    >
      {items.map((entry) => {
        const { title, meta } = customEntryRow(entry);
        return (
          <EntryRow
            key={entry.id}
            values={entry as unknown as Record<string, string>}
            fields={CUSTOM_ENTRY_FIELDS}
            label={title}
            title={title}
            meta={meta}
            open={openId === entry.id}
            dragging={sort.draggingId === entry.id}
            attach={sort.attachRow(entry.id)}
            handle={sort.handleProps(entry.id)}
            onToggle={() =>
              setOpenId((o) => (o === entry.id ? null : entry.id))
            }
            onSet={(field, value) =>
              updateCustomEntries(id, (list) =>
                list.map((e) =>
                  e.id === entry.id ? { ...e, [field]: value } : e,
                ),
              )
            }
            onRemove={() =>
              updateCustomEntries(id, (list) =>
                list.filter((e) => e.id !== entry.id),
              )
            }
          />
        );
      })}
    </EntryGroup>
  );
}

/** How many entries a section holds, and the line its collapsed row shows. */
function sectionSummary(
  resume: Resume,
  key: SectionKey,
): { count: number | null; gist: string } {
  if (key === "summary") {
    return {
      count: null,
      gist: resume.basics.summary.trim() || "Nothing written yet",
    };
  }
  const [count, gist] = isCustomKey(key)
    ? (() => {
        const items = resume.customSections[customIdOf(key)] ?? [];
        const names = items.map((e) => e.title || e.subtitle).filter(Boolean);
        return [items.length, names.join(", ")] as const;
      })()
    : [resume.sections[key].length, sectionGist(key, resume.sections[key])];
  return { count, gist: gist || (count ? "Untitled" : "No entries yet") };
}

const sectionRowId = (key: SectionKey) => `section-row-${key}`;

function SectionRow({
  resume,
  sectionKey,
  startOpen,
  dragging,
  attach,
  handle,
}: {
  resume: Resume;
  sectionKey: SectionKey;
  startOpen: boolean;
  dragging: boolean;
  attach: (el: HTMLElement | null) => void;
  handle: SortHandleProps;
}) {
  const [open, setOpen] = useState(startOpen);
  const bodyId = useId();
  const meta = resume.sectionMeta[sectionKey];
  const title = meta.title || "Untitled section";
  const custom = isCustomKey(sectionKey) ? sectionKey : null;
  const { count, gist } = sectionSummary(resume, sectionKey);

  const setMeta = (patch: Partial<typeof meta>) =>
    setResume((r) => ({
      ...r,
      sectionMeta: {
        ...r.sectionMeta,
        [sectionKey]: { ...r.sectionMeta[sectionKey], ...patch },
      },
    }));

  return (
    <li
      ref={attach}
      id={sectionRowId(sectionKey)}
      className={`scroll-mt-2 bg-surface ${dragging ? DRAGGING_ROW : ""}`}
    >
      <div className={open ? "bg-paper/50" : ""}>
        <div className="relative flex items-center gap-1 py-1.5 pr-3 pl-1.5 transition-colors duration-150 hover:bg-paper/50">
          <DragHandle label={title} {...handle} />
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((o) => !o)}
            className="min-w-0 flex-1 rounded-sm py-1 pl-1 text-left after:absolute after:inset-0"
          >
            <span className="flex items-baseline gap-2">
              <span
                className={`truncate text-sm font-semibold tracking-tight ${
                  meta.visible
                    ? "text-ink"
                    : "text-ink-muted line-through decoration-accent decoration-[1.5px]"
                }`}
              >
                {title}
              </span>
              {count ? (
                <span className="shrink-0 font-mono text-[0.68rem] text-ink-muted tabular-nums">
                  {count}
                </span>
              ) : null}
            </span>
            {!open && (
              <span className="mt-0.5 block truncate text-xs text-ink-muted">
                {meta.visible ? gist : "Hidden from the resume"}
              </span>
            )}
          </button>
          <IconButton
            label={
              meta.visible
                ? `Hide ${title} on resume`
                : `Show ${title} on resume`
            }
            className="relative z-10"
            onClick={() => setMeta({ visible: !meta.visible })}
          >
            {meta.visible ? (
              <Eye className="size-3.5" />
            ) : (
              <EyeOff className="size-3.5 text-accent" />
            )}
          </IconButton>
          <Disclosure open={open} />
        </div>
        <Collapsible id={bodyId} open={open}>
          <div className="space-y-3.5 px-3.5 pt-1.5 pb-4">
            <TextField
              label="Section title"
              value={meta.title}
              onChange={(next) => setMeta({ title: next })}
            />
            {sectionKey === "summary" ? (
              <TextArea
                label="Summary"
                value={resume.basics.summary}
                placeholder="Two or three sentences about who you are and what you’re looking for."
                onChange={(summary) => updateBasics({ summary })}
              />
            ) : isCustomKey(sectionKey) ? (
              <CustomEntryList
                id={customIdOf(sectionKey)}
                items={resume.customSections[customIdOf(sectionKey)] ?? []}
              />
            ) : (
              <EntryList
                sectionKey={sectionKey}
                items={resume.sections[sectionKey]}
              />
            )}
            {custom && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        `Delete “${title}” and all of its entries?`,
                      )
                    ) {
                      removeCustomSection(custom);
                    }
                  }}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-accent-soft hover:text-accent"
                >
                  <Trash className="size-3.5" />
                  Delete section
                </button>
              </div>
            )}
          </div>
        </Collapsible>
      </div>
    </li>
  );
}

/** Inline form for adding a section the built-in list doesn't cover. */
function AddSectionForm({
  onAdded,
  onCancel,
}: {
  onAdded: (key: CustomSectionKey) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState("");
  const inputId = useId();

  const add = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdded(addCustomSection(trimmed));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        add(title);
      }}
      className="space-y-3 border-b border-line/80 bg-paper/50 px-4 pt-3 pb-3.5"
    >
      <div>
        <label
          htmlFor={inputId}
          className="mb-1 block text-[0.72rem] font-medium text-ink-muted"
        >
          Section name
        </label>
        <div className="flex gap-1.5">
          <input
            id={inputId}
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onCancel();
            }}
            placeholder="e.g. Awards, Volunteering, Publications"
            className="h-[34px] min-w-0 flex-1 rounded-md border border-line bg-surface px-2.5 text-[0.8125rem] text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-ink focus:ring-2 focus:ring-accent/15"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="inline-flex h-[34px] items-center rounded-md bg-ink px-3 text-xs font-semibold text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink"
          >
            Add
          </button>
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-[0.72rem] font-medium text-ink-muted">
          Quick add
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CUSTOM_SECTION_PRESETS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => add(name)}
              className="inline-flex h-7 items-center gap-1 rounded-full border border-line bg-surface px-2.5 text-[0.72rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-deep"
            >
              <Plus className="size-3 text-accent" />
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="h-8 rounded-md px-3 text-xs font-medium text-ink-muted transition-colors hover:bg-paper-deep hover:text-ink"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export function ContentPanel({ resume }: { resume: Resume }) {
  const order = resume.sectionOrder;
  const visibleCount = order.filter(
    (key) => resume.sectionMeta[key].visible,
  ).length;
  const headingId = useId();
  const [adding, setAdding] = useState(false);
  // The section just created opens straight away so its entries can be filled in.
  const [freshKey, setFreshKey] = useState<SectionKey | null>(null);
  const {
    attachList,
    attachRow,
    handleProps,
    draggingId,
    hintId,
    announcement,
  } = useSortable({
    ids: order,
    labelOf: (key) => resume.sectionMeta[key as SectionKey]?.title || "Section",
    onMove: (index, delta) =>
      setResume((r) => ({
        ...r,
        sectionOrder: move(r.sectionOrder, index, delta),
      })),
  });

  return (
    <div className="space-y-4">
      <PersonalDetails basics={resume.basics} />

      <section
        aria-labelledby={headingId}
        className="overflow-clip rounded-lg border border-line bg-surface shadow-[0_1px_2px_rgba(29,27,24,0.04)]"
      >
        <header className="flex min-h-12 items-center justify-between gap-3 border-b border-line/80 py-2.5 pr-2.5 pl-4">
          <div className="flex min-w-0 items-baseline gap-2">
            <h2
              id={headingId}
              className="text-sm font-semibold tracking-tight text-ink"
            >
              Sections
            </h2>
            <span className="truncate font-mono text-[0.68rem] text-ink-muted tabular-nums">
              {visibleCount} of {order.length} visible
            </span>
          </div>
          {!adding && (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-dashed border-line-strong px-2 text-[0.72rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-deep"
            >
              <Plus className="size-3 text-accent" />
              Add section
            </button>
          )}
        </header>
        {adding && (
          <AddSectionForm
            onAdded={(key) => {
              setAdding(false);
              setFreshKey(key);
              requestAnimationFrame(() =>
                document.getElementById(sectionRowId(key))?.scrollIntoView({
                  block: "start",
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "auto"
                    : "smooth",
                }),
              );
            }}
            onCancel={() => setAdding(false)}
          />
        )}
        <ol ref={attachList} className="relative divide-y divide-line/80">
          {order.map((key) => (
            <SectionRow
              key={key}
              resume={resume}
              sectionKey={key}
              startOpen={key === freshKey}
              dragging={draggingId === key}
              attach={attachRow(key)}
              handle={handleProps(key)}
            />
          ))}
        </ol>
        <SortStatus hintId={hintId} announcement={announcement} />
      </section>
    </div>
  );
}
