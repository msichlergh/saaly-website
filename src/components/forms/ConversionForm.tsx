"use client";

import { useId, useState, type FormEvent } from "react";

import { CheckAllIcon } from "@/components/icons";
import type {
  ConversionFormContent,
  ConversionFormLayout,
  FormFieldSpec,
} from "@/components/forms/types";
import { cn } from "@/lib/utils";

/**
 * The one form shell behind both conversion pages.
 *
 * This is a visual clone with no backend. The submit handler cancels the event
 * and flips a local flag — nothing is read off the controls, there is no
 * `action`, no fetch, no third-party form embed and no analytics, so no field
 * value ever leaves the browser. Native validation still runs first, which is
 * what makes `required` and `type="email"` useful here.
 */

/* Matches the newsletter field in SiteFooter: white fill, hairline border,
   6px radius, Inter 14. The focus ring is the brand blue at low opacity so it
   reads on white without introducing a second accent. */
const FOCUS_RING = cn(
  "outline-none transition-colors duration-150",
  "focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/20",
);

const CONTROL_CLASS = cn(
  "w-full rounded-[6px] border border-line bg-white px-3",
  "text-[14px] leading-[19.6px] text-ink placeholder:text-grey-400",
  FOCUS_RING,
);

const INPUT_CLASS = cn(CONTROL_CLASS, "h-10");

/* Four rows of copy before it scrolls, and vertical-only resizing so dragging
   it can never break the column width. */
const TEXTAREA_CLASS = cn(CONTROL_CLASS, "min-h-[112px] resize-y py-[10px]");

const LABEL_CLASS = "text-[14px] leading-[19.6px] font-medium text-ink";

const HELPER_CLASS = "text-[12px] leading-[18px] text-grey-500";

/* Primary button from the design system: 36px tall, 6px radius, Inter 14/500. */
const SUBMIT_CLASS = cn(
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[6px]",
  "bg-near-black px-4 text-[14px] leading-[19.6px] font-medium text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
);

/**
 * Per-layout geometry. Kept as a lookup rather than inline conditionals so the
 * two shapes stay readable side by side.
 *
 * `inline` overrides the button to 40px: it sits beside a 40px field there, and
 * a 36px control next to a 40px input reads as a mistake.
 */
const LAYOUT = {
  stacked: {
    form: "flex flex-col gap-6",
    fields: "grid grid-cols-1 gap-5 sm:grid-cols-2",
    submit: "h-9 w-full sm:w-auto sm:self-start",
  },
  inline: {
    form: "flex flex-col gap-3 sm:flex-row sm:items-start",
    fields: "flex-1",
    submit: "h-10 w-full sm:w-auto",
  },
} as const;

interface FieldControlProps {
  field: FormFieldSpec;
  id: string;
  describedBy: string | undefined;
}

function FieldControl({ field, id, describedBy }: FieldControlProps) {
  if (field.type === "textarea") {
    return (
      <textarea
        id={id}
        name={field.name}
        required={field.required}
        placeholder={field.placeholder}
        aria-describedby={describedBy}
        className={TEXTAREA_CLASS}
      />
    );
  }

  return (
    <input
      id={id}
      name={field.name}
      type={field.type}
      required={field.required}
      autoComplete={field.autoComplete}
      placeholder={field.placeholder}
      aria-describedby={describedBy}
      className={INPUT_CLASS}
    />
  );
}

interface ConversionFormProps {
  content: ConversionFormContent;
  layout: ConversionFormLayout;
  className?: string;
}

export function ConversionForm({
  content,
  layout,
  className,
}: ConversionFormProps) {
  const baseId = useId();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isStacked = layout === "stacked";
  const geometry = LAYOUT[layout];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // No backend, and nothing to send: cancel the navigation and swap the UI.
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <div className={cn("w-full", className)}>
      {/* The live region is mounted up front so the message is announced when
          it appears, rather than arriving with the node that carries it. */}
      <div role="status" aria-live="polite">
        {isSubmitted ? (
          <div className="flex items-center gap-3 rounded-[8px] border border-line bg-surface px-4 py-3 text-left">
            <CheckAllIcon
              aria-hidden="true"
              className="size-[18px] shrink-0 text-ink"
            />
            <p className="text-[14px] leading-[19.6px] font-medium text-ink">
              {content.successMessage}
            </p>
          </div>
        ) : null}
      </div>

      {isSubmitted ? null : (
        <form
          aria-label={content.ariaLabel}
          onSubmit={handleSubmit}
          className={geometry.form}
        >
          <div className={geometry.fields}>
            {content.fields.map((field) => {
              const fieldId = `${baseId}-${field.name}`;
              const helperId = `${fieldId}-helper`;
              const hasHelper = field.helperText !== undefined;

              return (
                <div
                  key={field.name}
                  className={cn(
                    "flex flex-col gap-2 text-left",
                    isStacked && !field.half && "sm:col-span-2",
                  )}
                >
                  <label
                    htmlFor={fieldId}
                    className={cn(
                      LABEL_CLASS,
                      field.labelHidden === true && "sr-only",
                    )}
                  >
                    {field.label}
                  </label>

                  <FieldControl
                    field={field}
                    id={fieldId}
                    describedBy={hasHelper ? helperId : undefined}
                  />

                  {hasHelper ? (
                    <p id={helperId} className={HELPER_CLASS}>
                      {field.helperText}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            className={cn(SUBMIT_CLASS, geometry.submit)}
          >
            {content.submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}
