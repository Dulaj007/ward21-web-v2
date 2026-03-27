import { texts } from "../data";
import { help, roles } from "../data/credits";
import { useText } from "../lib/useText";

export default function Credits() {
  const { t } = useText();
  const { title, madeBy, withHelp } = t.credits;
  const thanks = t.credits.thanks ?? texts.en.credits.thanks;
  return (
    <div className="mx-auto max-w-3xl px-5 pt-32 pb-24 text-center sm:px-10 sm:pt-40">
      <h1 className="heading">{title}</h1>
      <p className="mt-16 text-bone/75">{madeBy}</p>
      <p className="mt-1 font-sign text-5xl leading-tight text-lamp">Yasitha Dulaj</p>
      <ul lang="en" className="mt-6 grid gap-2 text-xl">
        {roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
      <p className="mt-16 text-bone/75">{withHelp}</p>
      <dl lang="en" className="mt-4 grid gap-6 text-xl">
        {help.map(([role, name]) => (
          <div key={role} className="flex flex-col-reverse">
            <dt>{role}</dt>
            <dd className="font-sign text-3xl leading-tight">{name}</dd>
          </div>
        ))}
      </dl>
      <div lang="en" className="paper mt-20 grid gap-5 px-7 py-10 text-left text-lg sm:px-12 sm:py-14">
        {thanks.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
