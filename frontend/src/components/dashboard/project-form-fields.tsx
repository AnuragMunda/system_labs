// Shared form body for the New/Edit Project modals. Presentational and
// controlled: callers own the state and pass values + setters. The create and
// edit flows both persist the same name/description/visibility fields.
"use client";

import type { ChangeEvent, Ref } from "react";
import { AuthInput } from "@/components/auth/ui/auth-input";
import type { ProjectVisibility } from "@/data/dashboard-data";

// Labelled textarea sharing the input styling used by AuthInput, reused for the
// project description.
export function TextArea({
  label,
  id,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-sm border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>
  );
}

const VISIBILITY_OPTIONS: ProjectVisibility[] = ["private", "unlisted", "public"];

export interface ProjectFormFieldsProps {
  idPrefix: string;
  name: string;
  onNameChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
  visibility: ProjectVisibility;
  onVisibilityChange: (value: ProjectVisibility) => void;
  nameRef?: Ref<HTMLInputElement>;
}

export function ProjectFormFields({
  idPrefix,
  name,
  onNameChange,
  description,
  onDescriptionChange,
  visibility,
  onVisibilityChange,
  nameRef,
}: ProjectFormFieldsProps) {
  return (
    <div className="flex flex-col gap-5">
      <AuthInput
        label="Project name"
        name={`${idPrefix}-name`}
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        ref={nameRef}
      />

      <TextArea
        label="Description"
        id={`${idPrefix}-description`}
        value={description}
        onChange={(event) => onDescriptionChange(event.target.value)}
        placeholder="What are you building?"
      />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-xs font-medium text-muted-foreground">
          Visibility
        </legend>
        {VISIBILITY_OPTIONS.map((value) => (
          <label
            key={value}
            className="flex cursor-pointer items-center gap-2 text-sm capitalize text-foreground"
          >
            <input
              type="radio"
              name={`${idPrefix}-visibility`}
              value={value}
              checked={visibility === value}
              onChange={() => onVisibilityChange(value)}
              className="size-4 accent-primary"
            />
            {value}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
