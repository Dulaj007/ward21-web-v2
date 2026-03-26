import { useState } from "react";
import { Link } from "react-router-dom";
import { hasDatabase, send } from "../lib/db";
import { DownloadContext, useDownload } from "../lib/download";
import { links } from "../lib/site";
import { useForm } from "../lib/useForm";
import { useText } from "../lib/useText";
import Dialog from "./Dialog";
import Field from "./Field";
import Social from "./Social";

const FILE = import.meta.env.VITE_DOWNLOAD_LINK;

function Form({ onStart }) {
  const { t, to } = useText();
  const { form: text, downloadDialog: words } = t;
  const { errors, read } = useForm({ name: text.needName, email: text.needEmail, agree: text.needTerms });

  function start(event) {
    event.preventDefault();
    const values = read(event.currentTarget);
    if (!values) return;
    // Open the file right away: browsers block windows that open later, and the download
    // should also work if the database does not answer
    window.open(FILE, "_blank", "noopener");
    if (hasDatabase) send("downloadUsers", { name: values.name, email: values.email }).catch(console.error);
    onStart();
  }

  return (
    <form onSubmit={start} noValidate className="grid gap-5">
      <h2 className="heading-small pr-10">{words.title}</h2>
      <p>{words.text}</p>
      <Field label={words.name} name="name" autoComplete="name" maxLength={80} error={errors.name} />
      <Field label={words.email} name="email" type="email" autoComplete="email" maxLength={120} error={errors.email} />
      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="agree" className="mt-1 size-5 shrink-0 accent-blood" aria-invalid={errors.agree ? true : undefined} />
          <span>
            {words.agree}{" "}
            <Link to={to("/terms")} target="_blank" className="link">
              {words.terms}
            </Link>
          </span>
        </label>
        {errors.agree && <p className="mt-1.5 text-warn">{errors.agree}</p>}
      </div>
      <button className="button mt-1">{words.start}</button>
    </form>
  );
}

function Started() {
  const words = useText().t.downloadDialog;
  return (
    <div className="grid gap-5" role="status">
      <h2 className="heading-small pr-10">{words.started}</h2>
      <p>
        {words.startedText}{" "}
        <a href={FILE} target="_blank" rel="noreferrer" className="link">
          {words.link}
        </a>
      </p>
      <p>{words.meanwhile}</p>
      <Social />
    </div>
  );
}

function Missing() {
  const words = useText().t.downloadDialog;
  return (
    <div className="grid gap-5">
      <h2 className="heading-small pr-10">{words.title}</h2>
      <p>{words.missing}</p>
      <a href={links.discord} target="_blank" rel="noreferrer" className="button">
        Discord
      </a>
    </div>
  );
}

/** Holds the download window, so that every button on the page can open it. */
export function DownloadProvider({ children }) {
  const { t } = useText();
  const [step, setStep] = useState(null); // null | "form" | "started"
  return (
    <DownloadContext value={() => setStep("form")}>
      {children}
      <Dialog open={Boolean(step)} onClose={() => setStep(null)} label={t.downloadDialog.title} className="max-w-lg">
        <div className="p-6 sm:p-9">{!FILE ? <Missing /> : step === "started" ? <Started /> : <Form onStart={() => setStep("started")} />}</div>
      </Dialog>
    </DownloadContext>
  );
}

export function DownloadButton({ className = "", children }) {
  const open = useDownload();
  const { t } = useText();
  return (
    <button type="button" className={`button ${className}`} onClick={open}>
      {children ?? t.download}
    </button>
  );
}
