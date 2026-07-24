/**
 * Shapes shared by the two conversion forms (`/book-demo` and `/waitlist`).
 *
 * They live in their own module rather than inside `ConversionForm.tsx` so the
 * server-rendered content file can import them without pulling a client
 * component into its graph.
 */

/** The control types the two forms actually use. */
export type FormFieldType = "text" | "email" | "tel" | "textarea";

export interface FormFieldSpec {
  /** Doubles as the control's `name` and the stem of its generated `id`. */
  name: string;
  /** Visible label — or the accessible name alone when `labelHidden` is set. */
  label: string;
  type: FormFieldType;
  /**
   * The source form marks exactly one field "(optional)"; everything else is
   * required, which is the convention that marker implies.
   */
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  /** Rendered beneath the control and wired up with `aria-describedby`. */
  helperText?: string;
  /** Hides the label visually while keeping it in the accessibility tree. */
  labelHidden?: boolean;
  /** Shares a row with the next field from 640px up (the first/last name pair). */
  half?: boolean;
}

/**
 * `stacked` is the multi-field demo request; `inline` is the single-field
 * waitlist row where the button sits beside the input.
 */
export type ConversionFormLayout = "stacked" | "inline";

export interface ConversionFormContent {
  /** The form's accessible name — these forms have no visible legend. */
  ariaLabel: string;
  fields: readonly FormFieldSpec[];
  submitLabel: string;
  /** Replaces the whole form once it has been submitted. */
  successMessage: string;
}
