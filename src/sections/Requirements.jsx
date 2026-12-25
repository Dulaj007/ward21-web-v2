import { useState } from "react";
import requirements from "../data/requirements";
import { judgePc, readPc } from "../lib/pc";
import { useText } from "../lib/useText";

export default function Requirements() {
  const { t } = useText();
  const words = t.pc;
  const [pc, setPc] = useState(null);
  const result = pc && judgePc(pc);
  const facts = pc && [pc.graphics, pc.memory && `${words.atLeast} ${pc.memory} GB ${words.memory}`].filter(Boolean).join(", ");

  return (
    <section id="pc" className="tiles px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 className="heading">{words.title}</h2>
          <div className="mt-8 lg:min-h-44" aria-live="polite">
            {pc ? (
              <>
                <p className="font-sign text-3xl leading-tight text-lamp">{words.results[result]}</p>
                {facts && (
                  <p className="mt-3 text-lg">
                    {words.found}: {facts}
                  </p>
                )}
              </>
            ) : (
              <>
                <button type="button" className="button button-light" onClick={() => setPc(readPc())}>
                  {words.check}
                </button>
                <p className="mt-4 max-w-sm">{words.privacy}</p>
              </>
            )}
          </div>
        </div>
        <table className="w-full text-left text-lg sm:text-xl">
          <thead>
            <tr className="font-sign text-xl text-bone/80 sm:text-2xl">
              <td />
              <th scope="col" className="pr-4 pb-4 font-normal">{words.minimum}</th>
              <th scope="col" className="pb-4 font-normal">{words.recommended}</th>
            </tr>
          </thead>
          <tbody>
            {requirements.map(({ id, minimum, recommended }) => (
              <tr key={id} className="border-t border-bone/30 align-top">
                <th scope="row" className="w-1/4 py-4 pr-4 font-sign text-xl font-normal text-bone/80 sm:text-2xl">{words[id]}</th>
                <td className="py-4 pr-4">{minimum}</td>
                <td className="py-4">{recommended}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
