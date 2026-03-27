import { useEffect, useState, useSyncExternalStore } from "react";
import { FaBars, FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";
import { Link } from "react-router-dom";
import logo from "../media/logo.webp";
import { languages, toPath } from "../lib/site";
import { isOn, onSoundChange, toggleSound } from "../lib/sound";
import { useText } from "../lib/useText";
import Dialog from "./Dialog";
import { DownloadButton } from "./Download";

const sections = ["story", "inside", "trailer", "pc"];

export function Languages({ className = "" }) {
  const { lang, path } = useText();
  return (
    <ul className={`flex gap-1 ${className}`}>
      {Object.entries(languages).map(([code, name]) => (
        <li key={code}>
          <Link
            to={toPath(code, path)}
            lang={code}
            hrefLang={code}
            aria-current={code === lang ? "true" : undefined}
            className="block px-2 py-1.5 font-sign text-lg leading-none text-bone/60 hover:text-bone aria-[current]:text-lamp"
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Sound() {
  const { t } = useText();
  const on = useSyncExternalStore(onSoundChange, isOn, () => false);
  const label = on ? t.sound.on : t.sound.off;
  return (
    <button type="button" className="icon-button" onClick={toggleSound} aria-pressed={on} aria-label={label} title={label}>
      {on ? <FaVolumeHigh aria-hidden="true" /> : <FaVolumeXmark aria-hidden="true" />}
    </button>
  );
}

function Links({ onClick, className }) {
  const { t, path, to } = useText();
  return (
    <>
      {sections.map((id) => (
        <Link key={id} to={`${to("/")}#${id}`} onClick={onClick} className={className}>
          {t.nav[id]}
        </Link>
      ))}
      {["news", "credits"].map((id) => (
        <Link key={id} to={to(`/${id}`)} onClick={onClick} aria-current={path === `/${id}` ? "page" : undefined} className={className}>
          {t.nav[id]}
        </Link>
      ))}
    </>
  );
}

export default function Header() {
  const { t, to } = useText();
  const [open, setOpen] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const check = () => setMoved(scrollY > 40);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  const link =
    "font-sign text-xl leading-none text-bone/80 underline-offset-8 hover:text-bone hover:underline aria-[current]:text-lamp";
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${moved ? "bg-night/92" : ""}`}>
      <div className="flex h-18 items-center gap-6 px-4 sm:px-8">
        <Link to={to("/")} className={`shrink-0 transition-opacity duration-300 ${moved ? "" : "home-only-hidden"}`} aria-label="WARD 21">
          <img src={logo} width="900" height="325" alt="" className="w-26" />
        </Link>
        <nav className="hidden gap-7 lg:flex" aria-label={t.menu}>
          <Links className={link} />
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Languages className="hidden sm:flex" />
          <Sound />
          <DownloadButton className="hidden min-h-11 py-2 text-lg sm:inline-flex" />
          <button type="button" className="icon-button lg:hidden" onClick={() => setOpen(true)} aria-label={t.menu}>
            <FaBars aria-hidden="true" />
          </button>
        </div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} label={t.menu} className="menu">
        <nav className="flex min-h-full flex-col justify-center gap-6 p-8" aria-label={t.menu}>
          <Links onClick={() => setOpen(false)} className="font-sign text-4xl leading-none text-bone aria-[current]:text-lamp" />
          <Languages className="mt-6 -ml-2" />
        </nav>
      </Dialog>
    </header>
  );
}
