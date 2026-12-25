import { hasDatabase } from "../lib/db";
import { links } from "../lib/site";
import { useForm } from "../lib/useForm";
import { useText } from "../lib/useText";
import Field from "./Field";

/** Sends a report to the list `path` in the database. */
export default function ReportForm({ path, description, button }) {
  const { t } = useText();
  const { errors, state, submit } = useForm({ name: t.form.needName, email: t.form.needEmail, description: t.form.needText });

  if (!hasDatabase)
    return (
      <div>
        <p className="mb-5 text-lg">{t.report.noDatabase}</p>
        <a href={links.discord} target="_blank" rel="noreferrer" className="button">
          Discord
        </a>
      </div>
    );
  return (
    <form onSubmit={(event) => submit(event, path)} noValidate className="grid gap-5">
      <Field label={t.form.name} name="name" autoComplete="name" maxLength={80} error={errors.name} />
      <Field label={t.form.email} name="email" type="email" autoComplete="email" maxLength={120} error={errors.email} />
      <Field label={description} name="description" long maxLength={4000} error={errors.description} />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button className="button" disabled={state === "sending"}>
          {state === "sending" ? t.form.sending : button}
        </button>
        <p role="status" className={state === "failed" ? "text-warn" : ""}>
          {state === "done" && t.report.done}
          {state === "failed" && t.form.failed}
        </p>
      </div>
    </form>
  );
}
