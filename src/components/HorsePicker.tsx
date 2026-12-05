import { CHOICE_LABELS, type HorseChoice } from '../horses';

type Props = {
  value: HorseChoice | null;
  onChange: (choice: HorseChoice) => void;
  /** Which choices to offer. */
  options: HorseChoice[];
};

export function HorsePicker({ value, onChange, options }: Props) {
  return (
    <fieldset className="field">
      <legend>Horse</legend>
      <div className="chip-group">
        {options.map((o) => (
          <button
            type="button"
            key={o}
            className="chip neutral"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {CHOICE_LABELS[o]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
