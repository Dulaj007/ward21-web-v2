import { useState } from "react";
import { send } from "./db";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The state of a form that adds an entry to the database.
 * `checks` has the error text for every field that must be filled in.
 */
export function useForm(checks) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("ready"); // ready | sending | done | failed

  /** Returns the values, or nothing if something is missing. */
  function read(form) {
    const values = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));
    const wrong = Object.entries(checks).filter(([name]) => !values[name] || (name === "email" && !EMAIL.test(values.email)));
    setErrors(Object.fromEntries(wrong));
    if (!wrong.length) return values;
    form.elements[wrong[0][0]].focus();
  }

  async function submit(event, path) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = read(form);
    if (!values || state === "sending") return;
    setState("sending");
    try {
      await send(path, values);
      form.reset();
      setState("done");
      return values;
    } catch (error) {
      console.error(error);
      setState("failed");
    }
  }

  return { errors, state, read, submit };
}
