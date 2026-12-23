"use client";

// Large certificate upload area (client request) — the same big rectangular
// drag-and-drop design as the Photographs section: the whole rectangle is
// clickable, shows a certificate/document icon and an instruction line, and a
// separate "Upload Certificates" button sits below it. Purely presentational —
// the parent keeps its existing upload logic and receives plain File[].
import { useRef, useState } from "react";
import { FileBadge } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CERT_FILE_ACCEPT = ".pdf,image/jpeg,image/jpg,image/png,application/pdf";

export function CertificateDropArea({
  onFiles,
  accept = CERT_FILE_ACCEPT,
  disabled,
  instruction = "Drag and drop certificates here, or click to select files",
  formats = "PDF, JPG, JPEG, PNG — multiple files allowed",
}: {
  onFiles: (files: File[]) => void;
  accept?: string;
  disabled?: boolean;
  instruction?: string;
  formats?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);
  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        aria-disabled={disabled}
        onClick={() => { if (!disabled) inputRef.current?.click(); }}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) { e.preventDefault(); inputRef.current?.click(); }
        }}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (disabled) return;
          const files = Array.from(e.dataTransfer.files ?? []);
          if (files.length) onFiles(files);
        }}
        className={`flex min-h-[120px] w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed p-8 text-center transition-colors ${
          dragOver ? "border-amber-500 bg-amber-50" : "border-zinc-300 hover:border-amber-400 hover:bg-zinc-50"
        }`}
      >
        <FileBadge className="mb-2 h-10 w-10 text-muted-foreground" />
        <p className="text-sm text-zinc-700">{instruction}</p>
        <p className="mt-1 text-xs text-muted-foreground">{formats}</p>
      </div>
      <div className="flex justify-end">
        <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={() => inputRef.current?.click()}>
          <FileBadge className="mr-1.5 h-3.5 w-3.5" /> Upload Certificates
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            if (files.length) onFiles(files);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
