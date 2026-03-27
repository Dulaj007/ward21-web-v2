import { newsPhotos } from "../data/news";
import { photo } from "../lib/photos";
import { formatDate } from "../lib/date";
import { useText } from "../lib/useText";

export default function News() {
  const { lang, t } = useText();
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-10 sm:pt-40">
      <h1 className="heading">{t.news.title}</h1>
      <div className="mt-14 grid gap-20">
        {t.news.entries.map(({ id, date, title, subtitle, text }) => {
          const { small, large } = photo(newsPhotos[id]);
          return (
            <article key={id} className="grid items-start gap-x-14 gap-y-6 border-t border-bone/20 pt-8 lg:grid-cols-[5fr_7fr]">
              <div>
                <p className="text-bone/75">{date ? formatDate(date, lang) : t.news.early}</p>
                <h2 className="mt-2 font-sign text-4xl leading-tight">{title}</h2>
                <p className="mt-2 text-xl text-lamp">{subtitle}</p>
              </div>
              <div>
                <img src={large} srcSet={`${small} 640w, ${large} 1440w`} sizes="(min-width: 1024px) 55vw, 100vw" alt="" loading="lazy" className="aspect-video w-full object-cover" />
                <p className="mt-5 max-w-2xl text-lg">{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
