import { useEffect, useRef, useState } from "react";
import Field from "../components/Field";
import agentSmall from "../media/agent-s.webp";
import agent from "../media/agent.webp";
import { hasDatabase, readComments } from "../lib/db";
import { useOnScreen } from "../lib/hooks";
import { links } from "../lib/site";
import { useForm } from "../lib/useForm";
import { useText } from "../lib/useText";

function Write({ onPosted }) {
  const { t } = useText();
  const { errors, state, submit } = useForm({ name: t.form.needName, content: t.form.needText });

  async function post(event) {
    const values = await submit(event, "comments");
    if (values) onPosted({ id: `own-${Date.now()}`, ...values });
  }

  return (
    <form onSubmit={post} noValidate className="grid gap-5">
      <h3 className="heading-small">{t.players.write}</h3>
      <Field label={t.players.name} name="name" autoComplete="nickname" maxLength={40} error={errors.name} />
      <Field label={t.players.comment} name="content" long maxLength={300} error={errors.content} />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button className="button" disabled={state === "sending"}>
          {state === "sending" ? t.form.sending : t.players.post}
        </button>
        <p role="status" className={state === "failed" ? "text-warn" : ""}>
          {state === "done" ? t.players.done : state === "failed" ? t.form.failed : t.players.public}
        </p>
      </div>
    </form>
  );
}

export default function Players() {
  const { t } = useText();
  const section = useRef(null);
  const near = useOnScreen(section, "600px");
  const [comments, setComments] = useState(null);

  useEffect(() => {
    if (!near || !hasDatabase || comments) return;
    let gone = false;
    readComments()
      .then((list) => !gone && setComments(list))
      .catch((error) => console.error(error));
    return () => {
      gone = true;
    };
  }, [near, comments]);

  return (
    <section ref={section} className="relative overflow-hidden">
      <picture>
        <source media="(max-width: 800px)" srcSet={agentSmall} />
        <img src={agent} alt="" loading="lazy" className="cover object-left" />
      </picture>
      <div className="absolute inset-0 bg-linear-to-b from-night via-night/35 via-40% to-night" />
      <div className="relative py-24 sm:py-32">
        <h2 className="heading mx-auto max-w-7xl px-5 sm:px-10">{t.players.title}</h2>
        {comments?.length > 0 ? (
          <ul className="comments" tabIndex={0} aria-label={t.players.title}>
            {comments.map(({ id, name, content }) => (
              <li key={id} className="paper flex w-72 shrink-0 snap-start flex-col justify-between gap-6 p-6 sm:w-88">
                <p className="text-lg wrap-anywhere">{content}</p>
                <p className="font-sign text-xl leading-none wrap-anywhere">{name}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mx-auto mt-6 max-w-7xl px-5 text-lg sm:px-10 sm:text-xl">{t.players.none}</p>
        )}
        <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-10">
          <div className="ml-auto w-full max-w-lg bg-night/80 p-6 sm:p-9">
            {hasDatabase ? (
              <Write onPosted={(comment) => setComments((list) => [comment, ...(list ?? [])])} />
            ) : (
              <a href={links.discord} target="_blank" rel="noreferrer" className="button">
                {t.players.noDatabase}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
