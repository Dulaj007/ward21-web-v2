import { Link } from "react-router-dom";
import Social from "../components/Social";
import { newsPhotos } from "../data/news";
import { photo } from "../lib/photos";
import { formatDate } from "../lib/date";
import { useText } from "../lib/useText";

/** The latest update, and a letter from the developer. */
export default function Behind() {
  const { lang, t, to } = useText();
  const [latest] = t.news.entries;
  return (
    <section className="mx-auto grid max-w-7xl items-start gap-x-16 gap-y-20 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-2">
      <div>
        <h2 className="heading-small">{t.latest.title}</h2>
        <img src={photo(newsPhotos[latest.id]).small} width="640" height="360" alt="" loading="lazy" className="mt-7 w-full" />
        <h3 className="mt-6 font-sign text-3xl leading-tight">{latest.title}</h3>
        <p className="mt-1 text-bone/75">{formatDate(latest.date, lang)}</p>
        <p className="mt-4 text-lg">{latest.text}</p>
        <Link to={to("/news")} className="button button-plain mt-7">
          {t.latest.all}
        </Link>
      </div>
      <div className="paper grid gap-5 px-7 py-10 text-lg sm:px-12 sm:py-14 lg:mt-24">
        <h2 className="font-sign text-4xl leading-none">{t.dev.title}</h2>
        {t.dev.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="mt-2">
          <strong className="block font-sign text-3xl leading-tight font-normal">Yasitha Dulaj</strong>
          {t.dev.position}
        </p>
        <Social className="-ml-2 text-ink" />
      </div>
    </section>
  );
}
