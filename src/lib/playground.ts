// Controls for the component playgrounds on /studio/components/. The page renders every
// combination of the `case` controls at build time, and a small script shows the one that matches
// the controls; the other kinds change the visible example in place. Nothing here ships to the
// browser except the controls' settings, as JSON.

type Option = { label: string; value: string };

export type Control =
  /** Picks which prerendered example shows, such as a Button's variant or size. */
  | { kind: "case"; name: string; label: string; options: Option[] }
  /** Edits text in the example. `template` joins several text controls, such as "{lead} {rest}". */
  | { kind: "text"; name: string; label: string; value: string; target: string; template?: string }
  /** Shows only the first n elements that match `target`, such as cards in a grid. */
  | { kind: "count"; name: string; label: string; options: number[]; value: number; target: string }
  /** Swaps classes on `target`, such as a grid's column count. */
  | {
      kind: "class";
      name: string;
      label: string;
      options: (Option & { classes: string })[];
      value: string;
      target: string;
    }
  /** Sets an attribute on the example's frame, such as `data-hue`. */
  | {
      kind: "attr";
      name: string;
      label: string;
      options: Option[];
      value: string;
      attribute: string;
    };

export type CaseControl = Extract<Control, { kind: "case" }>;

/** The key that names one combination, such as "variant=ink&size=md". */
export const caseKey = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([name, value]) => `${name}=${value}`)
    .join("&");

/** Every combination of the case controls, in order, each with its key and values. */
export function combinations(controls: readonly Control[]) {
  const cases = controls.filter((control): control is CaseControl => control.kind === "case");
  let all: Record<string, string>[] = [{}];
  for (const control of cases) {
    all = all.flatMap((values) =>
      control.options.map((option) => ({ ...values, [control.name]: option.value })),
    );
  }
  return all.map((values, i) => ({ key: caseKey(values), values, first: i === 0 }));
}

/** A case control's options from plain values, with each value as its label. */
export const optionsOf = (values: readonly (string | number)[]): Option[] =>
  values.map((value) => ({ label: String(value), value: String(value) }));
