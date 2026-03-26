import { useRef, useState } from "react";
import logo from "../media/logo.webp";
import { checkAge } from "../lib/age";
import { useText } from "../lib/useText";
import { Languages } from "./Header";

const fields = [
  ["day", "DD", 2],
  ["month", "MM", 2],
  ["year", "YYYY", 4],
];

/**
 * Asks for the date of birth. It is part of every page and hidden by default: a script in
 * index.html adds the class "locked" to the page before it is drawn, if the age is not known yet.
 */
export default function Gate() {
  const { t } = useText();
  const [error, setError] = useState(null);
  const form = useRef(null);

  function enter(event) {
    event.preventDefault();
    const { day, month, year } = form.current.elements;
    const result = checkAge(day.value, month.value, year.value);
    if (result !== "adult") {
      setError(result);
      day.focus();
      return;
    }
    localStorage.setItem("ageVerified", "true");
    document.documentElement.classList.remove("locked");
    scrollTo(0, 0);
  }

  /** Goes to the next field when one is full. */
  function next(event) {
    const input = event.target;
    input.value = input.value.replace(/\D/g, "");
    if (input.value.length === input.maxLength) input.parentElement.nextElementSibling?.querySelector("input").select();
  }

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <Languages className="absolute top-5 right-5" />
      <form ref={form} onSubmit={enter} noValidate className="w-full max-w-md">
        <img src={logo} width="900" height="325" alt="WARD 21" className="mb-10 w-64" />
        <h2 id="gate-title" className="heading-small">
          {t.gate.title}
        </h2>
        <p className="mt-3 mb-7 text-lg">{t.gate.text}</p>
        <div className="flex gap-3">
          {fields.map(([name, hint, length]) => (
            <label key={name} className={length === 4 ? "w-32" : "w-20"}>
              <span className="mb-1.5 block font-sign text-lg leading-none text-bone/80">{t.gate[name]}</span>
              <input
                name={name}
                placeholder={hint}
                maxLength={length}
                inputMode="numeric"
                autoComplete={`bday-${name}`}
                onInput={next}
                aria-describedby="gate-error"
                className="field text-center"
              />
            </label>
          ))}
        </div>
        <p id="gate-error" role="alert" className="mt-3 min-h-7 text-warn">
          {error && t.gate[error]}
        </p>
        <button className="button mt-3 w-full sm:w-auto">{t.gate.enter}</button>
      </form>
    </div>
  );
}
