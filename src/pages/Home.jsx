import Finale from "../sections/Finale";
import Hallway from "../sections/Hallway";
import Hero from "../sections/Hero";
import Inside from "../sections/Inside";
import Story from "../sections/Story";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Hallway />
      <Inside />
      <Finale />
    </>
  );
}
