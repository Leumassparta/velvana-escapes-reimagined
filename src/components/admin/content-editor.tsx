import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Plus, Trash2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PHOTO_LIBRARY, resolveMedia } from "@/lib/media";
import { fieldLabel, selectClass } from "@/components/admin/admin-ui";
import {
  PRACTICAL_KEYS,
  formToRow,
  rowToForm,
  type ContentKind,
  type FieldDef,
  type FormValues,
} from "@/components/admin/content-config";

export interface RefOption {
  id: string;
  name: string;
}

interface DayDraft {
  title: string;
  description: string;
  location: string;
  accommodation: string;
  meals: string;
}

const emptyDay = (): DayDraft => ({ title: "", description: "", location: "", accommodation: "", meals: "" });

function friendlyError(message: string) {
  if (/duplicate key.*slug/i.test(message)) return "That web address (slug) is already used. Choose another.";
  if (/duplicate key.*name/i.test(message)) return "That name is already used.";
  if (/foreign key/i.test(message)) return "This item is linked to other records (for example bookings or reviews), so it can't be changed that way.";
  return message;
}

function PhotoPicker({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2">
      <div className="flex gap-3">
        {value && (
          <img src={resolveMedia(value)} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
        )}
        <div className="flex-1">
          <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Choose a site photo or paste an image link (https://...)" className="h-10 bg-white" />
          <button type="button" onClick={() => setOpen((v) => !v)} className="mt-2 text-xs font-medium text-velvana-green underline underline-offset-2">
            {open ? "Hide site photos" : "Choose from site photos"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {PHOTO_LIBRARY.map((path) => (
            <button
              key={path}
              type="button"
              onClick={() => {
                onChange(path);
                setOpen(false);
              }}
              className={`overflow-hidden rounded-lg ring-2 ${value === path ? "ring-velvana-green" : "ring-transparent hover:ring-velvana-gold"}`}
            >
              <img src={resolveMedia(path)} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({
  field,
  values,
  set,
  refs,
}: {
  field: FieldDef;
  values: FormValues;
  set: (name: string, value: string | boolean) => void;
  refs: Record<string, RefOption[]>;
}) {
  const id = `field-${field.name}`;
  const value = values[field.name];
  const label = (
    <label htmlFor={id} className={fieldLabel}>
      {field.label}
      {field.required ? " *" : ""}
    </label>
  );
  const help = field.help && <p className="mt-1 text-xs text-velvana-muted">{field.help}</p>;
  const wide = ["longtext", "textarea", "lines", "gallery", "image", "practical"].includes(field.type);

  let control;
  switch (field.type) {
    case "boolean":
      return (
        <label className="flex items-center gap-3 text-sm text-velvana-charcoal md:col-span-2">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => set(field.name, e.target.checked)} className="h-4 w-4 accent-velvana-green" />
          {field.label}
        </label>
      );
    case "textarea":
    case "longtext":
    case "lines":
    case "gallery":
      control = (
        <Textarea
          id={id}
          value={String(value ?? "")}
          onChange={(e) => set(field.name, e.target.value)}
          rows={field.type === "longtext" ? 10 : field.type === "textarea" ? 3 : 4}
          className="mt-2 bg-white"
          placeholder={field.type === "lines" ? "One per line" : field.type === "gallery" ? "One photo path or link per line" : undefined}
        />
      );
      break;
    case "image":
      control = <PhotoPicker id={id} value={String(value ?? "")} onChange={(v) => set(field.name, v)} />;
      break;
    case "ref":
      control = (
        <select id={id} value={String(value ?? "")} onChange={(e) => set(field.name, e.target.value)} className={`${selectClass} mt-2`}>
          <option value="">{field.required ? "Choose..." : "None"}</option>
          {(refs[field.ref ?? ""] ?? []).map((o) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
      );
      break;
    case "practical":
      return (
        <fieldset className="md:col-span-2">
          <legend className={fieldLabel}>{field.label}</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {PRACTICAL_KEYS.map((p) => (
              <div key={p.key}>
                <label htmlFor={`${id}-${p.key}`} className="text-xs text-velvana-muted">{p.label}</label>
                <Input
                  id={`${id}-${p.key}`}
                  value={String(values[`${field.name}.${p.key}`] ?? "")}
                  onChange={(e) => set(`${field.name}.${p.key}`, e.target.value)}
                  className="mt-1 h-10 bg-white"
                />
              </div>
            ))}
          </div>
        </fieldset>
      );
    default:
      control = (
        <>
          <Input
            id={id}
            type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
            step={field.type === "number" ? "any" : undefined}
            value={String(value ?? "")}
            onChange={(e) => set(field.name, e.target.value)}
            list={field.suggestions ? `${id}-list` : undefined}
            className="mt-2 h-10 bg-white"
          />
          {field.suggestions && (
            <datalist id={`${id}-list`}>
              {field.suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          )}
        </>
      );
  }
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      {label}
      {control}
      {help}
    </div>
  );
}

/** Create/edit panel for one catalogue item. */
export function ContentEditor({
  kind,
  row,
  refs,
  onClose,
  onSaved,
}: {
  kind: ContentKind;
  row: Record<string, unknown> | null;
  refs: Record<string, RefOption[]>;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [values, setValues] = useState<FormValues>(() => rowToForm(kind, row));
  const [days, setDays] = useState<DayDraft[]>([]);
  const [saving, setSaving] = useState(false);
  const id = row ? String(row["id"]) : null;
  const set = (name: string, value: string | boolean) => setValues((v) => ({ ...v, [name]: value }));

  useEffect(() => {
    if (!kind.hasDays || !id) return;
    void supabase
      .from("escape_days")
      .select("day_number, title, description, location, accommodation, meals")
      .eq("escape_id", id)
      .order("day_number")
      .then(({ data, error }) => {
        if (error) toast.error(`Couldn't load the itinerary: ${error.message}`);
        else
          setDays(
            (data ?? []).map((d) => ({
              title: d.title,
              description: d.description,
              location: d.location ?? "",
              accommodation: d.accommodation ?? "",
              meals: d.meals ?? "",
            })),
          );
      });
  }, [kind.hasDays, id]);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const result = formToRow(kind, values);
    if ("error" in result) {
      toast.error(result.error);
      return;
    }
    const cleanDays = days.filter((d) => d.title.trim() || d.description.trim());
    if (cleanDays.some((d) => !d.title.trim() || !d.description.trim())) {
      toast.error("Each itinerary day needs a title and a description.");
      return;
    }
    setSaving(true);
    try {
      const table = supabase.from(kind.table as "escapes");
      const saved = id
        ? await table.update(result.row as never).eq("id", id).select("id").single()
        : await table.insert(result.row as never).select("id").single();
      if (saved.error) throw new Error(friendlyError(saved.error.message));
      const savedId = saved.data.id;

      if (kind.hasDays) {
        const removed = await supabase.from("escape_days").delete().eq("escape_id", savedId);
        if (removed.error) throw new Error(removed.error.message);
        if (cleanDays.length) {
          const inserted = await supabase.from("escape_days").insert(
            cleanDays.map((d, i) => ({
              escape_id: savedId,
              day_number: i + 1,
              sort_order: i,
              title: d.title.trim(),
              description: d.description.trim(),
              location: d.location.trim() || null,
              accommodation: d.accommodation.trim() || null,
              meals: d.meals.trim() || null,
            })),
          );
          if (inserted.error) throw new Error(inserted.error.message);
        }
      }
      toast.success(`${kind.singular[0]!.toUpperCase()}${kind.singular.slice(1)} saved`);
      onSaved();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-velvana-charcoal/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${id ? "Edit" : "New"} ${kind.singular}`}>
      <form onSubmit={save} className="flex h-full w-full max-w-3xl flex-col bg-velvana-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-velvana-charcoal/5 bg-white px-6 py-4">
          <h2 className="text-2xl font-medium text-velvana-charcoal">
            {id ? `Edit ${kind.singular}` : `New ${kind.singular}`}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-velvana-muted hover:bg-velvana-ivory">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="grid gap-5 md:grid-cols-2">
            {kind.fields.map((f) => (
              <Field key={f.name} field={f} values={values} set={set} refs={refs} />
            ))}
          </div>

          {kind.hasDays && (
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-medium text-velvana-charcoal">Day-by-day itinerary</h3>
                <button type="button" onClick={() => setDays((d) => [...d, emptyDay()])} className="inline-flex items-center gap-1.5 rounded-full border border-velvana-green/30 px-4 py-1.5 text-sm font-medium text-velvana-green">
                  <Plus size={15} /> Add day
                </button>
              </div>
              {days.length === 0 && <p className="text-sm text-velvana-muted">No days yet.</p>}
              <div className="space-y-4">
                {days.map((day, i) => {
                  const setDay = (patch: Partial<DayDraft>) =>
                    setDays((all) => all.map((d, j) => (j === i ? { ...d, ...patch } : d)));
                  return (
                    <div key={i} className="rounded-xl border border-velvana-charcoal/5 bg-white p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm font-medium text-velvana-gold">Day {i + 1}</p>
                        <button type="button" onClick={() => setDays((all) => all.filter((_, j) => j !== i))} aria-label={`Remove day ${i + 1}`} className="text-velvana-muted hover:text-destructive">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="grid gap-3 md:grid-cols-2">
                        <Input aria-label="Day title" placeholder="Title *" value={day.title} onChange={(e) => setDay({ title: e.target.value })} className="h-10" />
                        <Input aria-label="Location" placeholder="Location" value={day.location} onChange={(e) => setDay({ location: e.target.value })} className="h-10" />
                        <Textarea aria-label="Day description" placeholder="What happens today *" value={day.description} onChange={(e) => setDay({ description: e.target.value })} rows={3} className="md:col-span-2" />
                        <Input aria-label="Accommodation" placeholder="Accommodation" value={day.accommodation} onChange={(e) => setDay({ accommodation: e.target.value })} className="h-10" />
                        <Input aria-label="Meals" placeholder="Meals (e.g. B, L, D)" value={day.meals} onChange={(e) => setDay({ meals: e.target.value })} className="h-10" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 border-t border-velvana-charcoal/5 bg-white px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-full border border-velvana-charcoal/15 px-6 py-2.5 text-sm font-medium text-velvana-charcoal">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="rounded-full bg-velvana-green px-6 py-2.5 text-sm font-medium text-white disabled:opacity-50">
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
