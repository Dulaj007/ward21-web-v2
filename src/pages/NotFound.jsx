import { Link } from "react-router-dom";
import Light from "../components/Light";
import { photo } from "../lib/photos";
import { useText } from "../lib/useText";

export default function NotFound() {
  const { t, to } = useText();
  return (
    <section className="relative flex h-svh min-h-130 items-end overflow-hidden">
      <img src={photo("stairs").large} alt="" className="cover" />
      <Light beam depth={0.6} radius="clamp(15rem, 30vw, 34rem)" />
      <div className="absolute inset-0 bg-linear-to-t from-night via-night/20 to-transparent" />
      <div className="relative px-5 pb-16 sm:px-10 sm:pb-20">
        <h1 className="heading">{t.notFound.title}</h1>
        <p className="mt-5 mb-8 max-w-xl text-lg sm:text-xl">{t.notFound.text}</p>
        <Link to={to("/")} className="button">
          {t.notFound.home}
        </Link>
      </div>
    </section>
  );
}
