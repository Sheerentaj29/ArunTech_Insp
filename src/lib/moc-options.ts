// Report Header MOC (client request): exactly these three options in every
// report header. "Custom" reveals a free-text input for any material
// specification; the resolved value (the option name or the typed text) is
// what is stored, synced and printed — never the literal word "Custom".
export const HEADER_MOC_OPTIONS = ["Carbon Steel", "Stainless Steel", "Custom"] as const;
export type HeaderMocOption = (typeof HEADER_MOC_OPTIONS)[number];
