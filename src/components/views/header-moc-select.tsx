"use client";

// Report Header MOC (client request): exactly three options — Carbon Steel,
// Stainless Steel, Custom — plus a free-text input for Custom. The RESOLVED
// value (the option name, or whatever the user typed for Custom) is passed
// to onChange; the parent syncs it into every applicable MOC field of the
// report so the user never selects MOC separately per table. A stored value
// that is not one of the three options (a saved custom spec, or a legacy
// grade) reopens as Custom with its text prefilled — nothing is lost.
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HEADER_MOC_OPTIONS } from "@/lib/moc-options";

export function HeaderMocSelect({
  value,
  onChange,
  label = "MOC (Material of Construction)",
  disabled,
}: {
  value: string;
  onChange: (resolved: string) => void;
  label?: string;
  disabled?: boolean;
}) {
  const isPreset = (HEADER_MOC_OPTIONS as readonly string[]).includes(value);
  const [choice, setChoice] = useState(isPreset ? value : value ? "Custom" : "");
  const [custom, setCustom] = useState(isPreset ? "" : value);

  useEffect(() => {
    const preset = (HEADER_MOC_OPTIONS as readonly string[]).includes(value);
    setChoice(preset ? value : value ? "Custom" : "");
    setCustom(preset ? "" : value);
  }, [value]);

  const emit = (c: string, t: string) => onChange(c === "Custom" ? t : c);

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={choice} onValueChange={(v) => { setChoice(v); emit(v, custom); }} disabled={disabled}>
        <SelectTrigger><SelectValue placeholder="Select MOC" /></SelectTrigger>
        <SelectContent>
          {HEADER_MOC_OPTIONS.map((o) => (
            <SelectItem key={o} value={o}>{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {choice === "Custom" && (
        <Input
          value={custom}
          onChange={(e) => { setCustom(e.target.value); emit("Custom", e.target.value); }}
          placeholder="Type the custom material specification"
          className="text-sm"
        />
      )}
    </div>
  );
}
