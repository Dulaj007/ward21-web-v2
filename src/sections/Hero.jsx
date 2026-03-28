import Light from "../components/Light";
import { DownloadButton } from "../components/Download";
import tallVideo from "../media/corridor-tall.mp4";
import tallImage from "../media/corridor-tall.webp";
import wideVideo from "../media/corridor.mp4";
import wideImage from "../media/corridor.webp";
import logo from "../media/logo.webp";
import { game } from "../lib/site";
import { useSilentVideo } from "../lib/hooks";
import { useText } from "../lib/useText";

const TALL = "(max-aspect-ratio: 4/5)";

export default function Hero() {
  const { t } = useText();
  const video = useSilentVideo();
  return (
    <section className="relative flex h-svh min-h-150 items-end overflow-hidden">
      {/* The first frame is there at once, the video starts on top of it */}
      <picture>
        <source media={TALL} srcSet={tallImage} />
        <img src={wideImage} alt="" fetchPriority="high" className="cover" />
      </picture>
      <video ref={video} loop muted playsInline preload="none" className="cover" aria-hidden="true">
        <source media={TALL} src={tallVideo} type="video/mp4" />
        <source src={wideVideo} type="video/mp4" />
      </video>
      <Light beam depth={0.72} radius="clamp(13rem, 24vw, 27rem)" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-night via-night/60 to-transparent" />

      <div className="relative w-full px-5 pb-10 sm:px-10 sm:pb-14">
        <h1>
          <img src={logo} width="900" height="325" alt="WARD 21" className="w-[min(82vw,38rem)]" />
          <span className="mt-4 block font-sign text-3xl leading-none text-bone sm:text-5xl">{t.hero.tagline}</span>
        </h1>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <p className="max-w-xl text-lg text-bone/90 sm:text-xl">{t.hero.text}</p>
          <div className="flex flex-wrap items-center gap-3">
            <DownloadButton />
            <a href="#trailer" className="button button-plain">
              {t.hero.trailer}
            </a>
          </div>
        </div>
        <p className="mt-6 text-bone/75">
          Windows, {game.size}, {t.version.toLowerCase()} {game.version}
        </p>
      </div>
    </section>
  );
}
