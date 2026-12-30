export const pageSections = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
] as const;

export const contactSection = {
  id: "contact",
  label: "Start a project",
} as const;

export const observedSectionIds = [
  "services",
  "work",
  "projects",
  "about",
  "faq",
  contactSection.id,
] as const;

export function sectionHref(id: string) {
  return `/#${id}`;
}

export const sectionHighlightOffset = 200;

export function resolveActiveSection(
  ids: readonly string[],
  getTop: (id: string) => number | null,
  marker = sectionHighlightOffset,
) {
  let current: string | null = null;

  for (const id of ids) {
    const top = getTop(id);
    if (top != null && top <= marker) {
      current = id;
    }
  }

  return current;
}
