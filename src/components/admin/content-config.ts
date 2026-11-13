/** Field setup for the admin content editor (one entry per catalogue table). */
export type FieldType = "text" | "textarea" | "longtext" | "number" | "boolean" | "lines" | "image" | "gallery" | "date" | "ref" | "practical";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  /** For "ref": which list to choose from. */
  ref?: "continents" | "destinations";
  suggestions?: string[];
  defaultValue?: string | boolean;
  help?: string;
}

export interface ContentKind {
  table: "escapes" | "experiences" | "destinations" | "continents" | "blog_posts";
  singular: string;
  plural: string;
  titleField: "name" | "title";
  publicPath: (slug: string) => string;
  fields: FieldDef[];
  hasDays?: boolean;
}

const CATEGORY_NAMES = [
  "Coastal", "Safari", "Highlands", "Desert", "Islands", "Cultural", "Luxury",
  "Adventure", "Photography", "Corporate", "Student", "Weekend",
];

const base = (titleField: "name" | "title" = "name"): FieldDef[] => [
  { name: titleField, label: titleField === "name" ? "Name" : "Title", type: "text", required: true },
  { name: "slug", label: "Web address (slug)", type: "text", required: true, help: "Lowercase words joined by dashes, e.g. wild-horizons. Filled in from the name if left empty." },
];

export const CONTENT_KINDS: Record<string, ContentKind> = {
  escapes: {
    table: "escapes",
    singular: "escape",
    plural: "Escapes",
    titleField: "name",
    publicPath: (slug) => `/escape/${slug}`,
    hasDays: true,
    fields: [
      ...base(),
      { name: "continent_id", label: "Continent", type: "ref", ref: "continents", required: true },
      { name: "destination_id", label: "Destination", type: "ref", ref: "destinations" },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "short_description", label: "Short description", type: "textarea" },
      { name: "description", label: "Full description", type: "longtext", required: true },
      { name: "image", label: "Main photo", type: "image", required: true },
      { name: "gallery", label: "Gallery photos", type: "gallery" },
      { name: "duration", label: "Duration", type: "text", required: true, help: "e.g. 7 days / 6 nights" },
      { name: "price_from", label: "Price from", type: "number", required: true },
      { name: "price_currency", label: "Price currency", type: "text", defaultValue: "USD" },
      { name: "price_basis", label: "Price basis", type: "text", defaultValue: "per person sharing" },
      { name: "accommodation_standard", label: "Accommodation standard", type: "text", required: true },
      { name: "highlights", label: "Highlights", type: "lines" },
      { name: "inclusions", label: "Included", type: "lines" },
      { name: "exclusions", label: "Not included", type: "lines" },
      { name: "best_time", label: "Best time to go", type: "text" },
      { name: "group_size", label: "Group size", type: "text" },
      { name: "difficulty", label: "Difficulty", type: "text" },
      { name: "featured", label: "Feature on continent pages", type: "boolean", defaultValue: false },
      { name: "sort_order", label: "Display order", type: "number", defaultValue: "0" },
    ],
  },
  experiences: {
    table: "experiences",
    singular: "experience",
    plural: "Experiences",
    titleField: "name",
    publicPath: (slug) => `/experience/${slug}`,
    fields: [
      ...base(),
      { name: "destination_id", label: "Destination", type: "ref", ref: "destinations" },
      { name: "category", label: "Category", type: "text", required: true, suggestions: CATEGORY_NAMES },
      { name: "short_description", label: "Short description", type: "textarea" },
      { name: "description", label: "Full description", type: "longtext", required: true },
      { name: "image", label: "Main photo", type: "image", required: true },
      { name: "gallery", label: "Gallery photos", type: "gallery" },
      { name: "duration", label: "Duration", type: "text" },
      { name: "price_from", label: "Price from", type: "number" },
      { name: "price_currency", label: "Price currency", type: "text", defaultValue: "USD" },
      { name: "highlights", label: "Highlights", type: "lines" },
      { name: "inclusions", label: "Included", type: "lines" },
      { name: "exclusions", label: "Not included", type: "lines" },
      { name: "difficulty", label: "Difficulty", type: "text" },
      { name: "best_time", label: "Best time to go", type: "text" },
      { name: "group_size", label: "Group size", type: "text" },
      { name: "is_standalone", label: "Bookable on its own", type: "boolean", defaultValue: true },
      { name: "sort_order", label: "Display order", type: "number", defaultValue: "0" },
    ],
  },
  destinations: {
    table: "destinations",
    singular: "destination",
    plural: "Destinations",
    titleField: "name",
    publicPath: (slug) => `/destinations/${slug}`,
    fields: [
      ...base(),
      { name: "continent_id", label: "Continent", type: "ref", ref: "continents", required: true },
      { name: "region", label: "Region", type: "text", required: true },
      { name: "country", label: "Country", type: "text", required: true },
      { name: "short_description", label: "Short description", type: "textarea" },
      { name: "description", label: "Full description", type: "longtext", required: true },
      { name: "image", label: "Main photo", type: "image", required: true },
      { name: "gallery", label: "Gallery photos", type: "gallery" },
      { name: "highlights", label: "Highlights", type: "lines" },
      { name: "practical_info", label: "Practical info", type: "practical" },
      { name: "latitude", label: "Latitude", type: "number" },
      { name: "longitude", label: "Longitude", type: "number" },
      { name: "sort_order", label: "Display order", type: "number", defaultValue: "0" },
    ],
  },
  continents: {
    table: "continents",
    singular: "continent",
    plural: "Continents",
    titleField: "name",
    publicPath: (slug) => `/destinations?continent=${slug}`,
    fields: [
      ...base(),
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Photo", type: "image" },
      { name: "sort_order", label: "Display order", type: "number", defaultValue: "0" },
    ],
  },
  blog: {
    table: "blog_posts",
    singular: "blog post",
    plural: "Blog posts",
    titleField: "title",
    publicPath: (slug) => `/blog/${slug}`,
    fields: [
      ...base("title"),
      { name: "category", label: "Category", type: "text", required: true, suggestions: ["Travel Tips", "Destinations", "Culture", "Wildlife", "Guides"] },
      { name: "excerpt", label: "Summary", type: "textarea", required: true },
      { name: "content", label: "Article", type: "longtext", required: true },
      { name: "image", label: "Cover photo", type: "image" },
      { name: "date", label: "Publish date", type: "date" },
      { name: "destination_id", label: "Related destination", type: "ref", ref: "destinations" },
      { name: "continent_id", label: "Related continent", type: "ref", ref: "continents" },
    ],
  },
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export const PRACTICAL_KEYS = [
  { key: "visa", label: "Visa" },
  { key: "bestTime", label: "Best time" },
  { key: "currency", label: "Currency" },
  { key: "health", label: "Health" },
] as const;

export type FormValues = Record<string, string | boolean>;

/** Turns a database row into editable form values. */
export function rowToForm(kind: ContentKind, row: Record<string, unknown> | null): FormValues {
  const values: FormValues = {};
  for (const f of kind.fields) {
    const v = row?.[f.name];
    if (f.type === "boolean") values[f.name] = row ? Boolean(v) : Boolean(f.defaultValue);
    else if (f.type === "lines" || f.type === "gallery") values[f.name] = Array.isArray(v) ? (v as string[]).join("\n") : "";
    else if (f.type === "practical") {
      const info = (v ?? {}) as Record<string, string>;
      for (const p of PRACTICAL_KEYS) values[`${f.name}.${p.key}`] = info[p.key] ?? "";
    } else if (f.type === "date") values[f.name] = typeof v === "string" ? v.slice(0, 10) : "";
    else values[f.name] = v === null || v === undefined ? (row ? "" : String(f.defaultValue ?? "")) : String(v);
  }
  return values;
}

/** Validates form values and converts them into a database row. Returns an error message on failure. */
export function formToRow(kind: ContentKind, values: FormValues): { row: Record<string, unknown> } | { error: string } {
  const row: Record<string, unknown> = {};
  for (const f of kind.fields) {
    if (f.type === "boolean") {
      row[f.name] = Boolean(values[f.name]);
      continue;
    }
    if (f.type === "practical") {
      const info: Record<string, string> = {};
      for (const p of PRACTICAL_KEYS) {
        const text = String(values[`${f.name}.${p.key}`] ?? "").trim();
        if (text) info[p.key] = text;
      }
      row[f.name] = Object.keys(info).length ? info : null;
      continue;
    }
    let text = String(values[f.name] ?? "").trim();
    if (f.name === "slug") text = slugify(text || String(values[kind.titleField] ?? ""));
    if (!text && typeof f.defaultValue === "string") text = f.defaultValue;
    if (f.required && !text) return { error: `${f.label} is required.` };
    if (f.type === "lines" || f.type === "gallery") {
      row[f.name] = text.split("\n").map((l) => l.trim()).filter(Boolean);
    } else if (f.type === "number") {
      if (!text) {
        row[f.name] = f.name === "sort_order" ? 0 : null;
        continue;
      }
      const n = Number(text);
      if (!Number.isFinite(n)) return { error: `${f.label} must be a number.` };
      row[f.name] = f.name === "sort_order" ? Math.round(n) : n;
    } else if (f.type === "date") {
      row[f.name] = text ? new Date(`${text}T00:00:00Z`).toISOString() : undefined;
      if (row[f.name] === undefined) delete row[f.name];
    } else {
      row[f.name] = text || null;
    }
  }
  return { row };
}
