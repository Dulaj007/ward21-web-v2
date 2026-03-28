import { DownloadButton } from "../components/Download";
import Light from "../components/Light";
import video from "../media/wall.mp4";
import image from "../media/wall.webp";
import { useSilentVideo } from "../lib/hooks";
import { useText } from "../lib/useText";

export default function Finale() {
  const { t } = useText();
  const ref = useSilentVideo();
  return (
    <section className="relative flex h-svh min-h-130 items-end overflow-hidden">
      <img src={image} alt="" loading="lazy" className="cover object-[46%_0%]" />
      <video ref={ref} src={video} loop muted playsInline preload="none" className="cover object-[46%_0%]" aria-hidden="true" />
      <Light depth={0.7} radius="clamp(15rem, 28vw, 32rem)" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-night via-night/70 to-transparent" />
      <div className="relative w-full px-5 pb-14 text-center sm:pb-20">
        <h2 className="heading">{t.finale.title}</h2>
        <p className="mt-4 mb-8 text-lg sm:text-xl">{t.finale.text}</p>
        <DownloadButton />
      </div>
    </section>
  );
}
