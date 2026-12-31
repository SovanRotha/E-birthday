"use client";

import { useId } from "react";
import { TextField } from "@/components/ui/text-field";

interface FolderFieldProps {
  value: string;
  folders: string[];
  onChange: (value: string) => void;
  className?: string;
}

/** Suggests the folders that exist. A new name makes a new folder. */
export function FolderField({ value, folders, onChange, className }: FolderFieldProps) {
  const listId = useId();

  return (
    <div className={className}>
      <TextField
        label="Folder (optional)"
        list={listId}
        maxLength={60}
        autoComplete="off"
        placeholder="Pick one or type a new name"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <datalist id={listId}>
        {folders.map((folder) => (
          <option key={folder} value={folder} />
        ))}
      </datalist>
    </div>
  );
}
